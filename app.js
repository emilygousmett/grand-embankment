/* The Grand Embankment: game engine. Vanilla JS, no dependencies. */
(function () {
  "use strict";
  var KEY = "grandembankment.v2";
  var LV = window.LEVELS, TR = window.TRAINING, CHECK = window.CHECK, CLIPS = window.CLIPS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MAXPTS = 0; LV.forEach(function (l) { MAXPTS += l.steps.length * 100; });

  /* ---------- Screens ---------- */
  var SC = [
    { id: "W1", sec: "w", kind: "leanne" },
    { id: "W2", sec: "w", kind: "poll" },
    { id: "W3", sec: "w", kind: "howto" },
    { id: "T1", sec: "t", kind: "why" },
    { id: "T2", sec: "t", kind: "flip" },
    { id: "T3", sec: "t", kind: "match" },
    { id: "T4", sec: "t", kind: "sort" },
    { id: "T5", sec: "t", kind: "authority" },
    { id: "T6", sec: "t", kind: "boundary" },
    { id: "T7", sec: "t", kind: "order" }
  ];
  LV.forEach(function (l, li) {
    SC.push({ id: l.id + "a", sec: li, kind: "arrive" });
    l.steps.forEach(function (s, si) { SC.push({ id: l.id + "s" + si, sec: li, kind: "step", si: si }); });
    SC.push({ id: l.id + "r", sec: li, kind: "review" });
  });
  SC.push({ id: "E1", sec: "e", kind: "report" }, { id: "E2", sec: "e", kind: "check" }, { id: "E3", sec: "e", kind: "close" });
  // spread correct answers across positions (never always first)
  var POS = [1, 2, 0, 2, 0, 1, 0, 2, 1, 2, 1, 0, 1, 0, 2, 0, 2, 1, 2, 0, 1, 0, 2, 1, 0, 2];
  var gstep = 0;
  LV.forEach(function (l) { l.steps.forEach(function (s) {
    var ok = s.opts.filter(function (o) { return o.ok; })[0], rest = s.opts.filter(function (o) { return !o.ok; });
    if (gstep % 2) rest.reverse();
    var p = POS[gstep % POS.length]; rest.splice(p, 0, ok); s.shown = rest; gstep++;
  }); });

  /* ---------- State & SCORM ---------- */
  function fresh() { return { cur: 0, started: false, done: {}, res: {}, mood: {}, score: 0, streak: 0, best: 0, bonus: 0, sound: true, poll: null, refl: "", act: {} }; }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { return fresh(); } }
  var S = load();
  var scorm = (function () {
    var api = null;
    function find(w) { var n = 0; while (w && !w.API && w.parent && w.parent !== w && n < 10) { w = w.parent; n++; } return w && w.API ? w.API : null; }
    try { api = find(window) || (window.opener && find(window.opener)); } catch (e) { api = null; }
    return {
      init: function () {
        if (!api) return; api.LMSInitialize("");
        var st = api.LMSGetValue("cmi.core.lesson_status");
        if (st === "not attempted" || !st) api.LMSSetValue("cmi.core.lesson_status", "incomplete");
        try { var sd = JSON.parse(api.LMSGetValue("cmi.suspend_data") || "null"); if (sd && !S.started) { S = Object.assign(fresh(), sd); } } catch (e) {}
      },
      set: function (k, v) { if (api) try { api.LMSSetValue(k, String(v)); } catch (e) {} },
      commit: function () { if (api) try { api.LMSCommit(""); } catch (e) {} },
      finish: function () { if (api) try { api.LMSFinish(""); } catch (e) {} }
    };
  })();
  scorm.init();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    scorm.set("cmi.core.lesson_location", String(S.cur));
    var sd = { cur: S.cur, started: S.started, done: S.done, res: S.res, mood: S.mood, score: S.score, streak: S.streak, bonus: S.bonus, act: S.act, poll: S.poll };
    scorm.set("cmi.suspend_data", JSON.stringify(sd).slice(0, 4000));
    scorm.commit();
  }
  window.addEventListener("beforeunload", function () { save(); scorm.finish(); });

  /* ---------- Sound ---------- */
  var actx = null;
  function tone(seq) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var t = actx.currentTime;
      seq.forEach(function (n) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = n.type || "sine"; o.frequency.value = n.f;
        g.gain.setValueAtTime(0.0001, t + n.at); g.gain.exponentialRampToValueAtTime(n.v || 0.12, t + n.at + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n.at + n.d);
        o.connect(g); g.connect(actx.destination); o.start(t + n.at); o.stop(t + n.at + n.d + 0.05);
      });
    } catch (e) {}
  }
  var SFX = {
    ding: function () { tone([{ f: 1046, at: 0, d: 0.9, v: 0.1 }, { f: 1318, at: 0.02, d: 0.9, v: 0.06 }]); },
    // click sounds off (Emily, 10 Dec 2026); only the lift ding plays
    good: function () {}, bad: function () {}, flip: function () {}
  };

  /* ---------- Helpers ---------- */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function toast(t) { var x = $("#toast"); x.textContent = t; x.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(function () { x.classList.remove("on"); }, 1800); }
  function fb(box, ok, html) { box.className = "fb" + (ok ? "" : " no"); box.innerHTML = html; box.hidden = false; (ok ? SFX.good : SFX.bad)(); }
  function flash(e) { if (!e) return; e.classList.remove("no"); void e.offsetWidth; e.classList.add("no"); setTimeout(function () { e.classList.remove("no"); }, 1400); }
  function moodState(m) { return m <= 25 ? "Calm" : m <= 50 ? "Settling" : m <= 75 ? "Annoyed" : "Furious"; }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }

  /* ---------- Audio (MP3 first, browser voice as fallback) ---------- */
  var voices = [];
  function loadVoices() { if (window.speechSynthesis) voices = speechSynthesis.getVoices(); }
  loadVoices(); if (window.speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices;
  function pickVoice(id) {
    var gb = voices.filter(function (v) { return /en[-_]GB/i.test(v.lang); });
    var en = gb.length ? gb : voices.filter(function (v) { return /^en/i.test(v.lang); });
    if (!en.length) return null;
    var idx = { "w01-leanne": 0, "ph-leanne": 0, "lobby-sue": 1, "l1-raj": 2, "l2-aisha": 1, "l3-kate": 1, "l4-brett": 2, "ph-caroline": 1 }[id] || 0;
    return en[idx % en.length];
  }
  function sentences(t) { return t.match(/[^.!?]+[.!?]+["”]?\s*|[^.!?]+$/g).map(function (x) { return x.trim(); }); }
  var playing = null;
  function stopAudio() { if (playing) playing.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  function player(id, text, name) {
    var p = el("div", "player");
    p.innerHTML = "<button class='play' aria-label='Play " + esc(name) + "'><span aria-hidden='true'>&#9654;</span></button><span class='dur'></span><button class='tlink' aria-expanded='false'>Transcript</button><div class='cap' aria-live='polite'></div>";
    var btn = $(".play", p), cap = $(".cap", p), tl = $(".tlink", p);
    var tr = el("div", "trans", esc(text)); tr.hidden = true;
    tl.onclick = function () { tr.hidden = !tr.hidden; tl.setAttribute("aria-expanded", String(!tr.hidden)); };
    var parts = sentences(text), audio = null, on = false, cues = null;
    fetch("audio/" + id + ".vtt").then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
      if (!t) return; cues = []; t.replace(/(\d+):(\d+)\.(\d+) --> [\d:.]+\s*\n([^\n]+)/g, function (m, a, b, c, txt) { cues.push([+a * 60 + +b + +("0." + c), txt]); });
    }).catch(function () {});
    var ctl = { stop: function () { on = false; if (audio && audio !== "tts") audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); btn.innerHTML = "<span aria-hidden='true'>&#9654;</span>"; btn.setAttribute("aria-label", "Play " + name); cap.textContent = ""; } };
    function tts() {
      if (!window.speechSynthesis) { tr.hidden = false; return ctl.stop(); }
      var v = pickVoice(id), k = 0;
      (function next() {
        if (!on) return; if (k >= parts.length) return ctl.stop();
        var u = new SpeechSynthesisUtterance(parts[k]); if (v) u.voice = v; u.lang = v ? v.lang : "en-GB"; u.rate = 1.02;
        cap.textContent = parts[k]; u.onend = function () { k++; next(); }; u.onerror = function () { k++; next(); };
        speechSynthesis.speak(u);
      })();
    }
    btn.onclick = function () {
      if (on) return ctl.stop();
      stopAudio(); playing = ctl; on = true;
      btn.innerHTML = "<span aria-hidden='true'>&#10074;&#10074;</span>"; btn.setAttribute("aria-label", "Pause");
      if (!audio) {
        audio = new Audio("audio/" + id + ".mp3");
        audio.addEventListener("error", function () { audio = "tts"; if (on) tts(); });
        audio.addEventListener("ended", function () { ctl.stop(); });
        audio.addEventListener("timeupdate", function () {
          var t = audio.currentTime;
          if (cues && cues.length) { for (var c = cues.length - 1; c >= 0; c--) if (t >= cues[c][0] - 0.05) { cap.textContent = cues[c][1]; break; } return; }
          if (!audio.duration) return; var tot = text.length, pos = t / audio.duration * tot, acc = 0;
          for (var i = 0; i < parts.length; i++) { acc += parts[i].length + 1; if (pos <= acc) { cap.textContent = parts[i]; break; } }
        });
      }
      if (audio === "tts") tts(); else audio.play().catch(function () { audio = "tts"; tts(); });
    };
    p.appendChild(tr);
    return p;
  }

  /* ---------- Frame: dial, floors, meter ---------- */
  var FLOORS = [{ k: "T", n: "Training Room" }].concat(LV.map(function (l) { return { k: l.dial, n: l.floor }; }));
  var ANG = { T: -81, L: -54, 1: -27, 2: 0, 3: 27, 4: 54, PH: 81 };
  function drawDial(key, label) {
    var d = $("#dial");
    if (!d.firstChild) {
      d.innerHTML = "<svg viewBox='0 0 180 96' aria-hidden='true'><path d='M30 88 A60 60 0 0 1 150 88' fill='none' stroke='#C9A55A' stroke-width='2'/>" +
        "<g fill='#C9A55A' font-family='Poppins' font-size='11' text-anchor='middle'><text x='19' y='81'>T</text><text x='32' y='50'>L</text><text x='57' y='28'>1</text><text x='90' y='20'>2</text><text x='123' y='28'>3</text><text x='148' y='50'>4</text><text x='161' y='81'>PH</text></g>" +
        "<g class='needle'><line x1='90' y1='88' x2='90' y2='36' stroke='#F6EFE2' stroke-width='3' stroke-linecap='round'/></g><circle cx='90' cy='88' r='7' fill='#C9A55A'/></svg><p></p>";
    }
    $(".needle", d).style.transform = "rotate(" + ANG[key] + "deg)";
    $("p", d).textContent = label;
  }
  function drawFloors(activeIdx) {
    var ol = $("#floors"); ol.innerHTML = "";
    FLOORS.forEach(function (f, i) {
      var li = el("li"), lvl = i - 1, st = "";
      var cleared = i === 0 ? S.done.T7 : S.done[LV[lvl].id + "r"];
      if (i === activeIdx) li.className = "on"; else if (cleared) li.className = "done";
      if (lvl >= 0 && S.res[LV[lvl].id] && cleared) st = "★" + stars(lvl);
      li.innerHTML = "<i>" + (cleared && i !== activeIdx ? "✓" : f.k) + "</i>" + esc(f.n) + (st ? "<span class='st'>" + st + "</span>" : "");
      ol.appendChild(li);
    });
  }
  function meterSVG() {
    return "<svg viewBox='0 0 190 120' aria-hidden='true'><defs><linearGradient id='mg' x1='0' x2='1'><stop offset='0' stop-color='#6FB7E8'/><stop offset='.55' stop-color='#E8C46F'/><stop offset='1' stop-color='#E0573E'/></linearGradient></defs>" +
      "<path d='M20 105 A75 75 0 0 1 170 105' fill='none' stroke='url(#mg)' stroke-width='14' stroke-linecap='round'/>" +
      "<g class='tneedle'><line x1='95' y1='105' x2='95' y2='42' stroke='#F6EFE2' stroke-width='4' stroke-linecap='round'/></g><circle cx='95' cy='105' r='9' fill='#C9A55A'/></svg>";
  }
  var lastMood = null;
  function setMeter(li, trend) {
    var m = S.mood[li], box = $("#meterbox"), l = LV[li];
    if (!box.firstChild || box.dataset.lv !== String(li)) {
      box.dataset.lv = li;
      box.innerHTML = "<div class='thermo'>" + meterSVG() + "<div class='mood'></div><div class='ml'>Guest mood</div><div class='mstate'></div><div class='mtrend'></div></div><div class='lvscore'>This floor<b class='lvp'>0</b>points</div>";
    }
    $(".tneedle", box).style.transform = "rotate(" + (-90 + m * 1.8) + "deg)";
    $(".mood", box).textContent = m; $(".mstate", box).textContent = moodState(m);
    var tr = $(".mtrend", box); tr.className = "mtrend" + (trend ? " " + trend : ""); tr.textContent = trend === "down" ? "▼ cooling down" : trend === "up" ? "▲ heating up" : "";
    $(".lvp", box).textContent = (S.res[l.id] && S.res[l.id].pts) || 0;
    var mm = $(".mmeter"); if (mm) { $("b", mm).textContent = m; $("i", mm).style.left = "calc(" + m + "% - 2px)"; }
  }
  function mobileMeter(li) {
    var m = S.mood[li], d = el("div", "mmeter", "<span>Mood</span><div class='bar'><i style='left:calc(" + m + "% - 2px)'></i></div><b>" + m + "</b>");
    d.setAttribute("role", "img"); d.setAttribute("aria-label", "Guest mood " + m + " out of 100");
    return d;
  }
  function hud(pop) {
    $("#score").textContent = S.score.toLocaleString("en-GB");
    $("#streak").textContent = S.streak ? "×" + S.streak : "0";
    if (pop) { var b = $("#score"); b.classList.add("pop"); setTimeout(function () { b.classList.remove("pop"); }, 600); }
  }
  function stars(li) {
    var r = S.res[LV[li].id] || {}, wrong = 0;
    Object.keys(r.steps || {}).forEach(function (k) { wrong += r.steps[k].wrong.length; });
    return Math.max(1, LV[li].max - wrong);
  }
  function liftTo(label, big) {
    SFX.ding();
    if (reduce) return;
    var o = el("div", "lift", "<div><span>Now arriving</span><b>" + esc(big) + "</b><span>" + esc(label) + "</span></div>");
    document.body.appendChild(o); setTimeout(function () { o.remove(); }, 1700);
  }

  /* ---------- Navigation ---------- */
  var gate = { done: true };
  function lock(done) { gate.done = done; $("#next").disabled = !done; $("#lockmsg").hidden = done; }
  function complete() { S.done[SC[S.cur].id] = 1; save(); lock(true); }
  function go(i) {
    stopAudio();
    var prev = SC[S.cur];
    S.cur = Math.max(0, Math.min(SC.length - 1, i)); save();
    var s = SC[S.cur];
    if (typeof s.sec === "number" && s.kind === "arrive" && prev && prev.sec !== s.sec && i > SC.indexOf(prev)) liftTo(LV[s.sec].floor, LV[s.sec].dial);
    render();
  }
  function render() {
    var s = SC[S.cur], main = $("#main");
    main.innerHTML = ""; main.scrollTop = 0;
    var w = el("div", "wrap"); main.appendChild(w);
    var lvl = typeof s.sec === "number" ? s.sec : -1;
    var where = s.sec === "w" ? "Welcome" : s.sec === "t" ? "Training Room" : s.sec === "e" ? "Shift report" : LV[lvl].floor + " · " + LV[lvl].place + " · " + LV[lvl].time;
    $("#where").textContent = where;
    if (lvl >= 0) { drawDial(LV[lvl].dial, "Now on " + LV[lvl].floor); drawFloors(lvl + 1); }
    else if (s.sec === "e") { drawDial("PH", "Shift complete"); drawFloors(-1); }
    else { drawDial(s.sec === "t" ? "T" : "L", s.sec === "t" ? "Training Room" : "Welcome"); drawFloors(s.sec === "t" ? 0 : -1); }
    var mb = $("#meterbox");
    if (lvl >= 0 && s.kind !== "review") { if (S.mood[lvl] == null) S.mood[lvl] = LV[lvl].mood; mb.hidden = false; setMeter(lvl); } else mb.hidden = true;
    lock(true);
    R[s.kind](w, s, !!S.done[s.id]);
    $("#next").textContent = s.kind === "review" ? (lvl < LV.length - 1 ? "Take the lift ›" : "See your shift report ›") : s.id === "T7" ? "Start your shift ›" : S.cur === SC.length - 1 ? "Finish" : "Continue";
    hud();
    main.focus({ preventScroll: true });
  }

  /* ---------- Screen renderers ---------- */
  var R = {};
  function head(w, kick, title) { w.appendChild(el("p", "kick", esc(kick))); w.appendChild(el("h2", "", esc(title))); }

  R.leanne = function (w) {
    head(w, "Welcome", "Meet your Duty Manager");
    var c = CLIPS["w01-leanne"], row = el("div", "clip");
    row.innerHTML = "<div class='photo'><img src='images/leanne.jpg' alt='Leanne Walsh, Duty Manager'></div>";
    var b = el("div", "bubble", "<h3>Leanne Walsh</h3><p class='meta'>Duty Manager · " + c.dur + "</p><q>" + esc(c.text) + "</q>");
    b.appendChild(player("w01-leanne", c.text, "Leanne")); row.appendChild(b); w.appendChild(row);
  };

  R.poll = function (w, s, rv) {
    var P = TR.poll; head(w, "Welcome", "Your first instinct");
    w.appendChild(el("p", "lead", esc(P.q)));
    var box = el("div", "poll"), f = el("div", "fb"); f.hidden = true;
    P.opts.forEach(function (o, i) {
      var b = el("button", "chip", esc(o.t));
      b.onclick = function () { S.poll = i; [].forEach.call(box.children, function (c) { c.classList.remove("ok", "no", "pick"); }); var best = !!o.best; b.classList.add(best ? "ok" : "pick"); f.className = "fb" + (best ? "" : " no"); f.innerHTML = (best ? "<b>Great!</b> " : "") + esc(o.fb) + " " + esc(P.end); f.hidden = false; (best ? SFX.good : SFX.flip)(); complete(); };
      box.appendChild(b);
    });
    w.appendChild(box); w.appendChild(f);
    if (S.poll != null) box.children[S.poll].click(); else lock(false);
  };

  R.howto = function (w) {
    head(w, "Welcome", "How the game works");
    w.appendChild(el("p", "lead", "Six guests. Six floors. Each one tougher than the last."));
    w.appendChild(el("div", "howto",
      "<div><b>🌡</b><span>Watch the <strong>mood meter</strong>. Good answers cool a guest down, poor ones heat them up.</span></div>" +
      "<div><b>★</b><span>Right first time is <strong>100 points</strong>. Get it wrong and you can try again for less.</span></div>" +
      "<div><b>×3</b><span>Three first-try answers in a row earns a <strong>streak bonus</strong>.</span></div>" +
      "<div><b>🛎</b><span>Clear a floor to earn a <strong>guest review</strong> and take the lift up.</span></div>"));
    w.appendChild(el("p", "callout", "First, a quick session in the Training Room."));
  };

  R.why = function (w) {
    head(w, "Training Room", "Why complaints are good news");
    w.appendChild(el("p", "lead", esc(TR.why.lead)));
    TR.why.body.forEach(function (t) { w.appendChild(el("p", "", esc(t))); });
    w.appendChild(el("p", "callout", esc(TR.why.call)));
  };

  R.flip = function (w, s, rv) {
    head(w, "Training Room", "The LAST method");
    w.appendChild(el("p", "inst", "Tap each card to flip it."));
    var g = el("div", "flips"), seen = S.act.flip || {};
    TR.last.forEach(function (c, i) {
      var f = el("button", "flip"); f.setAttribute("aria-label", c.w + ": " + c.says + " Trap: " + c.trap);
      f.innerHTML = "<div class='in'><div class='f'><b>" + c.l + "</b><span>" + c.w + "</span></div><div class='b'><h4>" + c.w + "</h4><p>" + esc(c.says) + "</p><p class='tr'><strong>Trap:</strong> " + esc(c.trap) + "</p></div></div>";
      f.onclick = function () { f.classList.toggle("open"); SFX.flip(); seen[i] = 1; S.act.flip = seen; if (Object.keys(seen).length === 4) complete(); else save(); };
      if (rv) f.classList.add("open");
      g.appendChild(f);
    });
    w.appendChild(g);
    if (!rv) lock(false);
  };

  R.match = function (w, s, rv) {
    var M = TR.match; head(w, "Training Room", "Listen for the real need");
    w.appendChild(el("p", "lead", "What a guest says isn't always what they need."));
    w.appendChild(el("div", "examples", M.eg.map(function (e) { return "<div>" + esc(e[0]) + "<i>→ " + esc(e[1]) + "</i></div>"; }).join("")));
    w.appendChild(el("p", "inst", "Tap a guest line, then tap what they probably need."));
    var grid = el("div", "match"), L = el("div", "", "<h4>Guest says</h4>"), N = el("div", "", "<h4>They need</h4>"), f = el("div", "fb");
    f.hidden = true; grid.appendChild(L); grid.appendChild(N); w.appendChild(grid); w.appendChild(f);
    var sel = null, got = S.act.match || {}, lb = [], nb = [];
    M.lines.forEach(function (t, i) {
      var b = el("button", "chip", esc(t)); lb.push(b); L.appendChild(b);
      b.onclick = function () { if (got[i] != null) return; sel = i; lb.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); };
    });
    var order = [2, 0, 3, 1, 4];
    order.forEach(function (ni) {
      var b = el("button", "chip", esc(M.needs[ni])); nb[ni] = b; N.appendChild(b);
      b.onclick = function () {
        if (sel == null) { toast("Pick a guest line first"); return; }
        if (M.ans[sel] === ni) { got[sel] = ni; S.act.match = got; mark(sel); fb(f, true, "<b>Great!</b> " + esc(M.ok.replace(/^Great! /, ""))); sel = null; if (Object.keys(got).length === 3) complete(); else save(); }
        else { fb(f, false, "<b>Not quite.</b> " + esc(M.no)); flash(b); }
      };
    });
    function mark(i) { lb[i].classList.remove("sel"); lb[i].classList.add("ok"); lb[i].disabled = true; nb[M.ans[i]].classList.add("ok"); nb[M.ans[i]].disabled = true; }
    Object.keys(got).forEach(function (k) { mark(+k); });
    if (Object.keys(got).length < 3) lock(false);
  };

  R.sort = function (w, s, rv) {
    head(w, "Training Room", "Real apology or not?");
    w.appendChild(el("p", "inst", "Tap a line, then choose where it belongs."));
    var pool = el("div", ""), bk = el("div", "buckets", "<button data-r='1'>Real apology</button><button data-r='0'>Not really</button>");
    var sorted = el("div", "sorted", "<div class='sortb'><h4>Real apology</h4></div><div class='sortb'><h4>Not really</h4></div>");
    var f = el("div", "fb"); f.hidden = true;
    w.appendChild(pool); w.appendChild(bk); w.appendChild(f); w.appendChild(sorted);
    var got = S.act.sort || {}, sel = null, chips = [];
    var order = [1, 0, 4, 3, 2, 5];
    order.forEach(function (i) {
      var it = TR.sort[i], b = el("button", "chip", esc(it.t)); chips[i] = b; pool.appendChild(b);
      b.onclick = function () { sel = i; chips.forEach(function (c) { if (c) c.classList.remove("sel"); }); b.classList.add("sel"); };
    });
    function place(i) {
      var it = TR.sort[i]; chips[i].remove();
      sorted.children[it.real ? 0 : 1].appendChild(el("div", "chip ok", esc(it.t) + "<span class='why'>" + esc(it.why) + "</span>"));
    }
    [].forEach.call(bk.children, function (btn) {
      btn.onclick = function () {
        if (sel == null) { toast("Pick a line first"); return; }
        var it = TR.sort[sel], real = btn.dataset.r === "1";
        if (it.real === real) { got[sel] = 1; S.act.sort = got; place(sel); fb(f, true, "<b>Great!</b> " + esc(it.why)); sel = null; if (Object.keys(got).length === 6) { complete(); bk.hidden = true; w.appendChild(el("p", "callout", "You can apologise for how they feel and what happened without arguing about whose fault it was.")); } else save(); }
        else { flash(chips[sel]); fb(f, false, "<b>Not quite.</b> " + (it.real ? "This one is sincere and owns the experience." : esc(it.why))); }
      };
    });
    Object.keys(got).forEach(function (k) { place(+k); });
    if (Object.keys(got).length < 6) lock(false); else { bk.hidden = true; w.appendChild(el("p", "callout", "You can apologise for how they feel and what happened without arguing about whose fault it was.")); }
  };

  R.authority = function (w) {
    head(w, "Training Room", "What you can fix yourself");
    w.appendChild(el("p", "lead", "Every hotel sets its own limits. These are The Grand Embankment's."));
    w.appendChild(el("div", "two",
      "<div class='panel'><p class='kick'>Your call</p><ul class='can'>" + TR.can.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>" +
      "<div class='panel'><p class='kick'>Call the Duty Manager</p><ul class='callm'>" + TR.call.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>"));
    w.appendChild(el("p", "", "<strong>Always:</strong> log what happened and what you offered on the guest's profile, so the next shift knows."));
    w.appendChild(el("div", "pms", "PROFILE NOTE · Rm 1208 · 21:52<br>Cold room service meal. Charge waived (£42). Club sandwich sent 21:55. Follow-up call 22:10. ‑ KT"));
  };

  R.boundary = function (w) {
    head(w, "Training Room", "When it stops being a complaint");
    w.appendChild(el("p", "lead", "Angry is OK. Abuse isn't. Swearing at you, threats or personal insults cross the line."));
    w.appendChild(el("p", "", "Under UK health and safety law, your employer has to assess and manage the risk of violence and abuse from customers. You don't have to just take it."));
    w.appendChild(el("div", "callout", "“I want to help you sort this out, but I can't while you're speaking to me like that. I'm going to get my Duty Manager.”"));
    w.appendChild(el("p", "", "Then step back, call the Duty Manager or security, and write down what happened."));
  };

  R.order = function (w, s, rv) {
    var O = TR.order; head(w, "Training Room", "Quick check: put LAST in order");
    w.appendChild(el("p", "lead", esc(O.intro)));
    var ul = el("ul", "order"), f = el("div", "fb"), chk = el("button", "gold", "Check order");
    f.hidden = true; w.appendChild(ul); var bw = el("div", "endbtns"); bw.appendChild(chk); w.appendChild(bw); w.appendChild(f);
    var cur = rv ? [0, 1, 2, 3] : (S.act.order || O.start.slice());
    function draw(result) {
      ul.innerHTML = "";
      cur.forEach(function (ix, pos) {
        var li = el("li", result ? (ix === pos ? "good" : "bad") : "", "<span class='n'>" + (pos + 1) + "</span><span class='t'>" + esc(O.items[ix].t) + (rv || (result && ix === pos) ? " <span class='tag'>" + O.items[ix].s + "</span>" : "") + "</span>");
        if (!rv) {
          var mv = el("span", "mv"), up = el("button", "", "▲"), dn = el("button", "", "▼");
          up.setAttribute("aria-label", "Move up"); dn.setAttribute("aria-label", "Move down");
          up.disabled = pos === 0; dn.disabled = pos === cur.length - 1;
          up.onclick = function () { cur.splice(pos - 1, 0, cur.splice(pos, 1)[0]); S.act.order = cur; draw(); };
          dn.onclick = function () { cur.splice(pos + 1, 0, cur.splice(pos, 1)[0]); S.act.order = cur; draw(); };
          mv.appendChild(up); mv.appendChild(dn); li.appendChild(mv);
        }
        ul.appendChild(li);
      });
    }
    chk.onclick = function () {
      var ok = cur.every(function (v, i) { return v === i; });
      draw(true);
      if (ok) { rv = true; draw(); chk.remove(); fb(f, true, "<b>Great!</b> That's LAST. Time to start your shift."); complete(); }
      else fb(f, false, "<b>Not yet.</b> The red ones are in the wrong place. Think: Listen, Apologise, Solve, Thank.");
    };
    draw();
    if (rv) { chk.remove(); } else lock(false);
  };

  function guestHead(l) {
    return el("div", "minig", "<img src='images/" + l.img + ".jpg' alt=''><div><b>" + esc(l.who) + "</b><small>" + esc(l.place) + " · " + esc(l.time) + "</small></div>");
  }

  R.arrive = function (w, s) {
    var l = LV[s.sec];
    w.appendChild(el("p", "kick", l.floor + " · " + l.place + " · " + l.time));
    w.appendChild(el("h2", "", "Guest " + (s.sec + 1) + " of " + LV.length + (s.sec === LV.length - 1 ? ": the VIP" : "")));
    w.appendChild(mobileMeter(s.sec));
    var row = el("div", "clip");
    row.innerHTML = "<div class='photo'><img src='images/" + l.img + ".jpg' alt='" + esc(l.who) + "'></div>";
    var b = el("div", "bubble", "<h3>" + esc(l.who) + "</h3><p class='meta'>" + esc(l.sub) + "</p><q>" + esc(l.script) + "</q>");
    b.appendChild(player(l.clip, l.script, l.speaker)); row.appendChild(b); w.appendChild(row);
    w.appendChild(el("div", "sys", "<b>" + (l.phone ? "Tip" : "On your screen") + "</b>" + esc(l.note)));
    w.appendChild(el("p", "inst", "Starting mood: " + l.mood + " (" + moodState(l.mood).toLowerCase() + "). " + l.steps.length + " steps: " + l.steps.map(function (x) { return x.name; }).join(", ") + "."));
    w.lastChild.style.marginTop = "14px";
  };

  R.step = function (w, s) {
    var li = s.sec, l = LV[li], st = l.steps[s.si];
    var res = S.res[l.id] = S.res[l.id] || { pts: 0, steps: {} };
    var r = res.steps[s.si] = res.steps[s.si] || { wrong: [], solved: false };
    w.appendChild(guestHead(l));
    var steps = el("div", "steps");
    l.steps.forEach(function (x, i) { steps.appendChild(el("span", i === s.si ? "on" : i < s.si ? "done" : "", esc(x.name))); });
    w.appendChild(steps);
    w.appendChild(mobileMeter(li));
    w.appendChild(el("p", "kick", "Step " + (s.si + 1) + " of " + l.steps.length + " · " + st.name)).style.marginTop = "18px";
    w.appendChild(el("p", "q", esc(st.q))).style.marginTop = "0";
    var cards = el("div", "cards"), f = el("div", "fb"); f.hidden = true;
    st.shown.forEach(function (o, oi) {
      var c = el("button", "card", esc(o.t));
      if (r.solved && o.ok) c.classList.add("ok");
      if (r.wrong.indexOf(oi) > -1) { c.classList.add("no"); c.disabled = true; }
      if (r.solved) c.disabled = true;
      c.onclick = function () {
        if (r.solved) return;
        var before = S.mood[li];
        S.mood[li] = clamp(before + o.d);
        var trend = S.mood[li] < before ? "down" : S.mood[li] > before ? "up" : "";
        var dtxt = "<span class='delta'>Mood " + (o.d > 0 ? "+" : "−") + Math.abs(o.d) + "</span>";
        if (o.ok) {
          var tries = r.wrong.length, pts = tries === 0 ? 100 : tries === 1 ? 50 : 20;
          r.solved = true; res.pts += pts; S.score += pts;
          if (tries === 0) { S.streak++; if (S.streak % 3 === 0) { S.score += 50; S.bonus += 50; res.pts += 50; toast("Streak ×" + S.streak + "! +50 bonus"); } } else S.streak = 0;
          c.classList.add("ok"); [].forEach.call(cards.children, function (x) { x.disabled = true; });
          var lead = /^(Great|Nailed)/.test(o.fb) ? "" : "<b>Great!</b> ";
          fb(f, true, lead + esc(o.fb).replace(/^(Great!|Nailed it\.)/, "<b>$1</b>") + dtxt + " <span class='delta'>+" + pts + " points</span>");
          if (st.after) { var c2 = CLIPS["ph-leanne"], lb = el("div", "bubble", "<h3>Leanne Walsh</h3><p class='meta'>Duty Manager · quietly, at your side</p><q>" + esc(c2.text) + "</q>"); lb.appendChild(player("ph-leanne", c2.text, "Leanne")); lb.style.marginTop = "14px"; f.after(lb); }
          complete();
        } else {
          r.wrong.push(oi); S.streak = 0; c.classList.add("no"); c.disabled = true;
          fb(f, false, "<b>Not quite.</b> " + esc(o.fb) + dtxt + " Try again.");
          save();
        }
        setMeter(li, trend); hud(o.ok);
      };
      cards.appendChild(c);
    });
    w.appendChild(cards); w.appendChild(f);
    if (r.solved) {
      var ok = st.shown.filter(function (o) { return o.ok; })[0];
      f.className = "fb"; f.innerHTML = (/^(Great|Nailed)/.test(ok.fb) ? "" : "<b>Great!</b> ") + esc(ok.fb).replace(/^(Great!|Nailed it\.)/, "<b>$1</b>"); f.hidden = false;
      if (st.after) { var c3 = CLIPS["ph-leanne"], lb2 = el("div", "bubble", "<h3>Leanne Walsh</h3><p class='meta'>Duty Manager</p><q>" + esc(c3.text) + "</q>"); lb2.appendChild(player("ph-leanne", c3.text, "Leanne")); lb2.style.marginTop = "14px"; f.after(lb2); }
    } else lock(false);
  };

  R.review = function (w, s) {
    var li = s.sec, l = LV[li], n = stars(li), res = S.res[l.id] || { pts: 0 };
    if (!S.done[s.id]) { S.done[s.id] = 1; save(); confetti(li === LV.length - 1); }
    w.appendChild(el("p", "kick", l.floor + " cleared"));
    w.appendChild(el("h2", "", "Guest review"));
    var st = ""; for (var i = 0; i < 5; i++) st += i < n ? "★" : "<i>★</i>";
    var quote = n >= l.max ? l.stars5 : n >= 3 ? "Good in the end, but it took a while to feel heard." : "They sorted it eventually, but it was hard work getting there.";
    w.appendChild(el("div", "review", "<div class='stars' aria-label='" + n + " out of 5 stars'>" + st + "</div><blockquote>“" + esc(quote) + "”</blockquote><cite>" + esc(l.reviewer) + "</cite>"));
    w.appendChild(el("div", "lvstats", "<span>Floor points <b>" + res.pts + "</b></span><span>Final mood <b>" + S.mood[li] + "</b></span>"));
    if (l.max < 5) w.appendChild(el("div", "sys", "<b>Why 4 stars is the top score here</b>Not every guest leaves delighted. Fair and respected is a win."));
    w.appendChild(el("div", "lessons", "<div><b>What works here</b>" + esc(l.why) + "</div><div><b>Pro tip</b>" + esc(l.tip) + "</div>"));
    drawFloors(li + 1);
  };
  function confetti(big) {
    if (reduce) return;
    var c = el("div", "confetti"), cols = ["#C9A55A", "#E2C887", "#F6EFE2", "#6FB7E8"];
    for (var i = 0; i < (big ? 90 : 36); i++) { var p = el("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % 4]; p.style.animationDelay = Math.random() * 0.8 + "s"; c.appendChild(p); }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 3800);
  }

  R.report = function (w) {
    head(w, "Shift complete", "Your shift report");
    var badge = S.score >= 2100 ? "Recovery Pro" : S.score >= 1400 ? "Guest Hero" : "Trainee";
    var ini = badge.split(" ").map(function (x) { return x[0]; }).join("");
    w.appendChild(el("div", "badge", "<div class='ring'>" + ini + "</div><div><small>The Grand Embankment · Front desk</small><strong>" + badge + "</strong>" + S.score.toLocaleString("en-GB") + " points</div>"));
    var rows = LV.map(function (l, i) { var n = stars(i), s = ""; for (var k = 0; k < n; k++) s += "★"; return "<tr><td>" + esc(l.floor) + "</td><td>" + esc(l.who.split(",")[0]) + "</td><td>" + s + "</td></tr>"; }).join("");
    w.appendChild(el("table", "rtable", rows));
    var cnt = {}, names = ["Listen", "Apologise", "Solve", "Thank"];
    names.forEach(function (n) { cnt[n] = 0; });
    LV.forEach(function (l) { var r = S.res[l.id]; if (!r) return; l.steps.forEach(function (st, i) { var k = st.name === "Escalate" ? "Solve" : st.name; if (r.steps[i]) cnt[k] += r.steps[i].wrong.length; }); });
    var sorted = names.slice().sort(function (a, b) { return cnt[a] - cnt[b]; });
    var total = names.reduce(function (a, n) { return a + cnt[n]; }, 0);
    var tips = { Listen: "Let them finish and repeat it back before you explain anything.", Apologise: "Drop the 'but' and the 'if', and don't point at another team.", Solve: "Offer a real fix with a time, inside your authority.", Thank: "Thank them for something real, then follow up." };
    w.appendChild(el("div", "lessons", total === 0 ? "<div><b>Your LAST profile</b>A perfect shift. Every step right first time.</div>" :
      "<div><b>Strongest step</b>" + sorted[0] + "</div><div><b>Work on</b>" + sorted[3] + ". " + tips[sorted[3]] + "</div>"));
    var pct = Math.min(100, Math.round(S.score / MAXPTS * 100));
    scorm.set("cmi.core.score.raw", pct); scorm.set("cmi.core.score.min", 0); scorm.set("cmi.core.score.max", 100);
    scorm.set("cmi.core.lesson_status", "completed"); scorm.commit();
  };

  R.check = function (w, s) {
    head(w, "Before you go", "One last check");
    w.appendChild(el("p", "inst", "No meter, no points. Just three quick questions."));
    var got = S.act.check || {};
    CHECK.forEach(function (Q, qi) {
      var bl = el("div", "qblock"); bl.appendChild(el("p", "q", (qi + 1) + ". " + esc(Q.q))).style.marginTop = "0";
      var cards = el("div", "cards"), f = el("div", "fb"); f.hidden = true;
      Q.opts.forEach(function (o) {
        var c = el("button", "card", esc(o.t));
        c.onclick = function () {
          if (o.ok) { c.classList.add("ok"); [].forEach.call(cards.children, function (x) { x.disabled = true; }); fb(f, true, esc(o.fb).replace(/^Great!/, "<b>Great!</b>")); got[qi] = 1; S.act.check = got; if (Object.keys(got).length === CHECK.length) complete(); else save(); }
          else { c.classList.add("no"); c.disabled = true; fb(f, false, "<b>Not quite.</b> " + esc(o.fb) + " Try again."); }
        };
        if (got[qi]) { c.disabled = true; if (o.ok) c.classList.add("ok"); }
        cards.appendChild(c);
      });
      if (got[qi]) { var okk = Q.opts.filter(function (o) { return o.ok; })[0]; f.className = "fb"; f.innerHTML = esc(okk.fb).replace(/^Great!/, "<b>Great!</b>"); f.hidden = false; }
      bl.appendChild(cards); bl.appendChild(f); w.appendChild(bl);
    });
    if (Object.keys(got).length < CHECK.length) lock(false);
  };

  R.close = function (w) {
    head(w, "Take it with you", "Shift's done");
    w.appendChild(el("p", "lead", "Guests won't remember the problem. They'll remember you."));
    w.appendChild(el("p", "", "<strong>Reflect (optional):</strong> think of a complaint you've handled or seen. Which LAST step would you do differently next time?"));
    var ta = el("textarea"); ta.setAttribute("aria-label", "Your reflection"); ta.value = S.refl || "";
    ta.oninput = function () { S.refl = ta.value; save(); };
    w.appendChild(ta); w.appendChild(el("p", "note", "Your answer is private and not shared with anyone."));
    var b = el("div", "endbtns", "<a class='gold' href='pocket-card.pdf' download>Download the LAST pocket card</a><button class='ghost' id='again'>Play again</button>");
    w.appendChild(b);
    $("#again", b).onclick = function () { var snd = S.sound; S = fresh(); S.sound = snd; S.started = true; S.cur = 10; save(); go(10); };
  };

  /* ---------- Boot ---------- */
  function syncSound() { var b = $("#sound"); b.textContent = S.sound ? "🔊" : "🔇"; b.setAttribute("aria-pressed", String(S.sound)); b.setAttribute("aria-label", S.sound ? "Sound on" : "Sound off"); }
  function showGame() { $("#title").hidden = true; $("#game").hidden = false; render(); }
  function showTitle() { stopAudio(); $("#game").hidden = true; $("#title").hidden = false; $("#resume").hidden = !(S.started && S.cur > 0); }
  $("#start").onclick = function () { if (S.started && S.cur > 0) { var snd = S.sound; S = fresh(); S.sound = snd; } S.started = true; S.cur = 0; save(); showGame(); };
  $("#resume").onclick = function () { showGame(); };
  $("#back").onclick = function () { if (S.cur === 0) showTitle(); else go(S.cur - 1); };
  $("#next").onclick = function () { if (!gate.done) return; if (S.cur === SC.length - 1) { showTitle(); return; } go(S.cur + 1); };
  $("#sound").onclick = function () { S.sound = !S.sound; if (!S.sound) stopAudio(); save(); syncSound(); };
  document.addEventListener("keydown", function (e) { if (e.key === "m" && e.target.tagName !== "TEXTAREA") $("#sound").click(); });
  syncSound();
  if (S.started && S.cur > 0) { $("#start").textContent = "Start again"; $("#resume").hidden = false; }
})();
