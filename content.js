/* The Grand Embankment: course content. Edit copy here. */
window.LEVELS = [
 {
  "floor": "Lobby",
  "dial": "L",
  "place": "Front desk",
  "time": "1:15pm",
  "who": "Sue and Gary Henderson",
  "sub": "From York · 2 nights, King room · Check-in from 3pm",
  "img": "hendersons",
  "clip": "lobby-sue",
  "speaker": "Sue Henderson",
  "dur": "0:14",
  "mood": 20,
  "note": "Your system shows the room is still being cleaned.",
  "stars5": "Room wasn't ready but the front desk were brilliant. Showers, bags stored, a text when it was ready. Felt looked after.",
  "reviewer": "Sue H., York",
  "why": "You listened for the need (somewhere to change before lunch), not just the request (the room).",
  "tip": "Early check-in is never guaranteed. How you handle the wait is.",
  "max": 5,
  "phone": false,
  "script": "Hi. Henderson. We've come down on the train from York and the girl on the phone said the room might be ready early. We've got a lunch booking in Covent Garden at two and I'd really like to change first.",
  "id": "L1",
  "steps": [
   {
    "name": "Listen",
    "q": "What do you say first?",
    "opts": [
     {
      "t": "You'll want to freshen up after that train. So you need to change before lunch at two?",
      "ok": true,
      "fb": "Great! You heard the real need: somewhere to change before lunch.",
      "d": -10
     },
     {
      "t": "Our standard check-in is from 3pm, so the room won't be ready yet. It's all in your confirmation email.",
      "ok": false,
      "fb": "True, but leading with the policy tells her you're not listening.",
      "d": 15
     },
     {
      "t": "Let me have a look in the system. (You start typing without asking anything.)",
      "ok": false,
      "fb": "Checking is fine, but you've jumped ahead without hearing what she needs.",
      "d": 5
     }
    ],
    "after": false
   },
   {
    "name": "Apologise",
    "q": "Your system confirms it: about 45 more minutes. What do you say?",
    "opts": [
     {
      "t": "I'm sorry, Mrs Henderson. It's not ready yet, and I know you wanted to change before lunch.",
      "ok": true,
      "fb": "Great! Sincere, and you didn't blame anyone.",
      "d": -10
     },
     {
      "t": "Sorry, housekeeping are running behind today.",
      "ok": false,
      "fb": "Blaming another team makes the hotel look disorganised.",
      "d": 10
     },
     {
      "t": "Sorry if the person on the phone gave you the wrong idea.",
      "ok": false,
      "fb": "'Sorry if' sounds like you're doubting her.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Solve",
    "q": "What do you offer?",
    "opts": [
     {
      "t": "I'll store your bags and you can change in our wellness centre. I'll text you the minute your room's ready.",
      "ok": true,
      "fb": "Great! You solved what she actually needed, all within your authority.",
      "d": -10
     },
     {
      "t": "Let me upgrade you to one of our river-view suites instead, at no extra charge. That way you can go straight up and change now.",
      "ok": false,
      "fb": "There's no suite free, and it's not your call. Never promise what you can't deliver.",
      "d": 10
     },
     {
      "t": "If you pop back at about three, it'll definitely be ready. There are some lovely cafés along the river.",
      "ok": false,
      "fb": "That leaves her with nowhere to change before lunch.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Thank",
    "q": "How do you finish?",
    "opts": [
     {
      "t": "Thanks for bearing with us, Sue. Enjoy lunch, and keep an eye out for my text.",
      "ok": true,
      "fb": "Nailed it. Warm, personal, and she knows what happens next.",
      "d": -5
     },
     {
      "t": "No problem at all. Enjoy your lunch, and the room should be ready later. Next, please!",
      "ok": false,
      "fb": "Feels like you're moving her along.",
      "d": 5
     },
     {
      "t": "Thanks. Just so you know for next time, you can book early check-in when you reserve, for a small fee.",
      "ok": false,
      "fb": "A lecture at the end undoes the good work.",
      "d": 10
     }
    ],
    "after": false
   }
  ]
 },
 {
  "floor": "Level 1",
  "dial": "1",
  "place": "Phone call · Room 1208",
  "time": "9:40pm",
  "who": "Raj Mehta",
  "sub": "Room 1208 · Business traveller · 3 nights",
  "img": "raj",
  "clip": "l1-raj",
  "speaker": "Raj Mehta",
  "dur": "0:13",
  "mood": 40,
  "note": "On the phone they can't see your face. Your words and tone do all the work.",
  "stars5": "Room service was slow one night but the guy on the desk sorted it in minutes and even called back to check. Good hotel.",
  "reviewer": "Raj M., Birmingham",
  "why": "A real fix, a clear time, a choice, and a follow-up call. You also logged it on his profile so the next shift knows.",
  "tip": "On the phone, repeat back what you heard. It's the only way they know you're listening.",
  "max": 5,
  "phone": true,
  "script": "Yeah, hi, it's Raj in 1208. I ordered a steak at ten to nine. It's just turned up and it's stone cold. I've got a 7am meeting, I haven't eaten since lunch, and frankly I'm over it.",
  "id": "L2",
  "steps": [
   {
    "name": "Listen",
    "q": "What do you say first?",
    "opts": [
     {
      "t": "That's not good enough, Mr Mehta. So it arrived cold, and you need to eat before an early start?",
      "ok": true,
      "fb": "Great! You repeated it back so he knows you've got it.",
      "d": -10
     },
     {
      "t": "I'm sorry, we've got a big function downstairs tonight, so the kitchen's been flat out since six.",
      "ok": false,
      "fb": "An explanation this early sounds like an excuse.",
      "d": 15
     },
     {
      "t": "Can I just pop you on hold for a sec? I'll get the restaurant on the other line.",
      "ok": false,
      "fb": "Putting an angry guest on hold before they've finished makes it worse.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Apologise",
    "q": "What do you say next?",
    "opts": [
     {
      "t": "I'm really sorry. Fifty minutes for a cold meal isn't good enough, especially tonight.",
      "ok": true,
      "fb": "Great! You owned it without blaming the kitchen.",
      "d": -10
     },
     {
      "t": "I'm so sorry, Mr Mehta. The kitchen's completely slammed tonight with the function, so everything's taking longer than usual.",
      "ok": false,
      "fb": "That's still an excuse with 'sorry' in front of it.",
      "d": 10
     },
     {
      "t": "Sorry about that.",
      "ok": false,
      "fb": "Too short. It sounds like you're reading a script.",
      "d": 5
     }
    ],
    "after": false
   },
   {
    "name": "Solve",
    "q": "What do you offer?",
    "opts": [
     {
      "t": "I'll take it off your bill. A fresh steak is 25 minutes, or a club sandwich is 15. Which would you prefer?",
      "ok": true,
      "fb": "Great! A real fix, a clear time and a choice. The meal is under £75, so it's your call.",
      "d": -15
     },
     {
      "t": "I'll ask the kitchen to reheat it and send it straight back up. It should only take ten minutes.",
      "ok": false,
      "fb": "Reheated steak is not a fix. He'll be calling back.",
      "d": 10
     },
     {
      "t": "I'll pass this on to the restaurant manager first thing tomorrow, and make sure someone gets back to you about it.",
      "ok": false,
      "fb": "He needs food tonight, not a report tomorrow.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Thank",
    "q": "He picks the sandwich. How do you finish?",
    "opts": [
     {
      "t": "Thanks for telling us straight away. I'll call you at 10 to check it's arrived and it's hot.",
      "ok": true,
      "fb": "Nailed it. The follow-up call is what he'll remember.",
      "d": -5
     },
     {
      "t": "Thanks for calling, Mr Mehta. I'll let the kitchen know so it doesn't happen next time.",
      "ok": false,
      "fb": "No follow-up means he's left hoping it turns up.",
      "d": 5
     },
     {
      "t": "Thanks for your patience, enjoy your meal!",
      "ok": false,
      "fb": "He hasn't been patient, and he hasn't got a meal yet. Thank him for something real.",
      "d": 5
     }
    ],
    "after": false
   }
  ]
 },
 {
  "floor": "Level 2",
  "dial": "2",
  "place": "Front desk",
  "time": "11:40pm",
  "who": "Aisha Rahman",
  "sub": "Room 715 · 1 night · Flying out of Heathrow at 7am",
  "img": "aisha",
  "clip": "l2-aisha",
  "speaker": "Aisha Rahman",
  "dur": "0:13",
  "mood": 50,
  "note": "Room 717, next door, is booked to a wedding party. Your system shows a quiet King room free on level 10.",
  "stars5": "Wedding party next door until all hours, but the desk sent security straight up and called me back to check. Made my flight. Can't fault them.",
  "reviewer": "Aisha R., Leeds",
  "why": "You acted fast, had a plan B, and helped with the real need: sleep before an early flight.",
  "tip": "Never send a guest to sort out the noise themselves. Send security, and always have a plan B.",
  "max": 5,
  "phone": false,
  "script": "Sorry, I've come down because no one's answering the phone. The room next door has been partying since eleven. Music, shouting, the lot. I've got a seven o'clock flight out of Heathrow and I need to be up at four.",
  "steps": [
   {
    "name": "Listen",
    "q": "What do you say first?",
    "opts": [
     {
      "t": "That sounds awful with an early flight. So it's next door, and it's been going since about eleven?",
      "ok": true,
      "fb": "Great! You showed you'd heard the problem and why it matters tonight.",
      "d": -10
     },
     {
      "t": "It's a Saturday night and there's a wedding on, I'm afraid.",
      "ok": false,
      "fb": "That tells her to put up with it.",
      "d": 15
     },
     {
      "t": "Have you tried knocking on their door?",
      "ok": false,
      "fb": "Never put a guest in the middle of it. That's the hotel's job, and it can be unsafe.",
      "d": 15
     }
    ]
   },
   {
    "name": "Apologise",
    "q": "What do you say next?",
    "opts": [
     {
      "t": "I'm really sorry, Ms Rahman. You should be able to sleep, and right now you can't.",
      "ok": true,
      "fb": "Great! Sincere and specific, without blaming the other guests.",
      "d": -10
     },
     {
      "t": "Sorry, but we can't really control what other guests do in their rooms. It's a busy weekend.",
      "ok": false,
      "fb": "'Sorry, but' cancels it, and you can do something about it.",
      "d": 10
     },
     {
      "t": "Oh, I'm so sorry about that. Honestly, weddings are always a nightmare, they get so loud after the speeches.",
      "ok": false,
      "fb": "Joking about other guests sounds unprofessional.",
      "d": 5
     }
    ]
   },
   {
    "name": "Solve",
    "q": "What do you offer?",
    "opts": [
     {
      "t": "Security is on the way to 717. If it isn't quiet in 15 minutes, I'll move you up to level 10, and book your wake-up call and taxi.",
      "ok": true,
      "fb": "Great! Fast action, a plan B, and help with her real need. Moving rooms is within your authority.",
      "d": -15
     },
     {
      "t": "I'll make a note on their booking and have a firm word with the wedding party in the morning, before they check out. That should stop it happening again.",
      "ok": false,
      "fb": "She needs sleep tonight, not a word tomorrow.",
      "d": 15
     },
     {
      "t": "I'll give you tonight free.",
      "ok": false,
      "fb": "It's over your £75 limit, and it doesn't stop the noise.",
      "d": 5
     }
    ]
   },
   {
    "name": "Thank",
    "q": "Security is on the way. How do you finish?",
    "opts": [
     {
      "t": "Thanks for coming down to tell us. I'll call your room at midnight to make sure it's quiet.",
      "ok": true,
      "fb": "Nailed it. The midnight call shows you'll see it through.",
      "d": -10
     },
     {
      "t": "Thanks for your patience. Goodnight!",
      "ok": false,
      "fb": "She hasn't had a choice about being patient. And no follow-up.",
      "d": 5
     },
     {
      "t": "Thanks. I'll let the wedding party know it was you who complained, so they know to keep it down.",
      "ok": false,
      "fb": "Never name the guest who complained. It can make things worse, or unsafe.",
      "d": 15
     }
    ]
   }
  ],
  "id": "L3"
 },
 {
  "floor": "Level 3",
  "dial": "3",
  "place": "Concierge desk",
  "time": "8:10am",
  "who": "Kate Nguyen, Mia (7) and Leo (9)",
  "sub": "From Oxford · Heading home tomorrow morning",
  "img": "nguyens",
  "clip": "l3-kate",
  "speaker": "Kate Nguyen",
  "dur": "0:13",
  "mood": 55,
  "note": "The booking email shows tomorrow's date. The concierge who booked it isn't on today.",
  "stars5": "The concierge mixed up our cruise but the team fixed it within minutes and spoiled the kids. Mistakes happen. It's how they fix them.",
  "reviewer": "Kate N., Oxford",
  "why": "You owned a colleague's mistake without blaming anyone, and gave the family a choice.",
  "tip": "Fix the guest first. Sort out what went wrong internally later, out of sight.",
  "max": 5,
  "phone": false,
  "script": "We've just gone down to Westminster Pier for the 9:30 river cruise to Greenwich your concierge booked. They said our booking's for tomorrow. We go home tomorrow. The kids have been talking about this all week.",
  "id": "L4",
  "steps": [
   {
    "name": "Listen",
    "q": "What do you say first?",
    "opts": [
     {
      "t": "So you asked for today at 9:30, the booking says tomorrow, and you go home tomorrow?",
      "ok": true,
      "fb": "Great! Checking the facts calmly shows you're taking her seriously.",
      "d": -10
     },
     {
      "t": "Are you sure you asked for today? Our concierge is usually spot on, and they always read the date back to guests.",
      "ok": false,
      "fb": "Questioning her memory will make this much worse.",
      "d": 20
     },
     {
      "t": "Did you check the confirmation email when it came through? The date would have been on there.",
      "ok": false,
      "fb": "Even if she didn't, pointing it out now helps no one.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Apologise",
    "q": "The booking was our mistake. What do you say?",
    "opts": [
     {
      "t": "I'm so sorry, Ms Nguyen. That's our mistake, and I know the kids were looking forward to it.",
      "ok": true,
      "fb": "Great! When it's the hotel's error, own it. It doesn't matter which colleague made it.",
      "d": -15
     },
     {
      "t": "Sorry, the person who booked it isn't on today, so I can't tell you what happened.",
      "ok": false,
      "fb": "To the guest, you are the hotel. Don't point at a colleague.",
      "d": 10
     },
     {
      "t": "I'm sorry. I think it might have been the cruise company's error, they've had a few problems with their booking system lately.",
      "ok": false,
      "fb": "Guessing at someone else's fault sounds like dodging.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Solve",
    "q": "You check: the 9:30 is full, the 11am has space. What do you offer?",
    "opts": [
     {
      "t": "I can move you to the 11am cruise today. Or there's the London Eye at 10, a short walk away. Which would the kids like?",
      "ok": true,
      "fb": "Great! Two good options and the family gets to choose.",
      "d": -15
     },
     {
      "t": "I'll refund the cruise in full straight away. Here's a map of the area, and there's lots on near the river, so you'll find something else to do today.",
      "ok": false,
      "fb": "A refund doesn't save their last day. They need a plan.",
      "d": 10
     },
     {
      "t": "I'll put in a formal complaint about our concierge so this doesn't happen to anyone else.",
      "ok": false,
      "fb": "That's an internal matter, and it doesn't help the family at all.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Thank",
    "q": "They choose the 11am cruise. How do you finish?",
    "opts": [
     {
      "t": "Thanks for coming straight to us. Your new tickets are in your email, and I'll have snacks ready for the kids.",
      "ok": true,
      "fb": "Nailed it. A small extra for the kids goes a long way.",
      "d": -10
     },
     {
      "t": "Thanks for understanding. These things happen.",
      "ok": false,
      "fb": "'These things happen' makes the mistake sound unimportant.",
      "d": 10
     },
     {
      "t": "Thanks so much! As a little sorry, here's a voucher for two cocktails at our rooftop bar tonight, on us.",
      "ok": false,
      "fb": "Nice thought, wrong guest. She's here with two kids.",
      "d": 5
     }
    ],
    "after": false
   }
  ]
 },
 {
  "floor": "Level 4",
  "dial": "4",
  "place": "Front desk · Checkout",
  "time": "10:50am",
  "who": "Brett Collins",
  "sub": "2 nights · Booked through a travel website",
  "img": "brett",
  "clip": "l4-brett",
  "speaker": "Brett Collins",
  "dur": "0:12",
  "mood": 65,
  "note": "The bill: valet parking £45 x 2 nights = £90. Minibar £14 (sensor-logged at 11:52pm). The booking terms say: \"Valet parking £45 per night, not included.\"",
  "stars5": "Parking's a rip-off but the woman at checkout was great about the minibar and didn't make me feel like an idiot.",
  "reviewer": "Brett C., Chelmsford",
  "why": "You were fair where the guest was right, firm where he wasn't, and kind about both.",
  "tip": "LAST doesn't mean giving the guest everything. It means they leave feeling heard and treated fairly.",
  "max": 4,
  "phone": false,
  "script": "What's this? £90 for parking? Nobody said parking was extra. And £14 for the minibar? I didn't touch the minibar. I'm not paying for stuff I didn't use.",
  "id": "L5",
  "steps": [
   {
    "name": "Listen",
    "q": "What do you say first?",
    "opts": [
     {
      "t": "Let's go through it together. So it's the parking and the minibar that don't look right?",
      "ok": true,
      "fb": "Great! Calm, on his side of the desk, and clear on both issues.",
      "d": -10
     },
     {
      "t": "Everything on the bill should be correct, sir. Our system adds all the charges automatically.",
      "ok": false,
      "fb": "Even if it is, defending the bill first starts an argument.",
      "d": 15
     },
     {
      "t": "Parking's in the terms you agreed to, sir.",
      "ok": false,
      "fb": "Right fact, wrong moment. He hasn't finished yet.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Apologise",
    "q": "What do you say?",
    "opts": [
     {
      "t": "I'm sorry, Mr Collins. Nobody likes a surprise on the bill.",
      "ok": true,
      "fb": "Great! You're sorry about the surprise without saying the charge is wrong.",
      "d": -10
     },
     {
      "t": "I'm really sorry we charged you for the parking. I can see why that was a shock at checkout.",
      "ok": false,
      "fb": "The parking charge is correct. Apologising for it implies you'll take it off.",
      "d": 5
     },
     {
      "t": "I'm sorry, Mr Collins, but you did agree to the terms when you booked.",
      "ok": false,
      "fb": "'Sorry, but' cancels the apology.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Solve",
    "q": "The minibar uses sensors, which can charge when items are just moved. What do you do?",
    "opts": [
     {
      "t": "I'll take off the £14 minibar charge. Parking was in your booking terms, so that stays, but I'll email you the terms and a VAT invoice.",
      "ok": true,
      "fb": "Great! Fair on the minibar, firm and kind on the parking. His mood ticks up a little, and that's OK: not every answer can be yes.",
      "d": 5
     },
     {
      "t": "Don't worry, Mr Collins, I'll take both charges off for you.",
      "ok": false,
      "fb": "That's £104, over your £75 limit, and the parking charge is valid. You've given away revenue to avoid a hard moment. His mood drops, but it's still the wrong call.",
      "d": -15
     },
     {
      "t": "The minibar is automatic and the parking's in the terms, so I'm afraid both charges have to stay on the bill.",
      "ok": false,
      "fb": "Sensors do make mistakes. Holding firm on a small, doubtful charge costs more goodwill than it's worth.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Thank",
    "q": "He's still not thrilled about parking. How do you finish?",
    "opts": [
     {
      "t": "Thanks for raising it before you left. I've noted on your profile that parking is extra. Safe drive home.",
      "ok": true,
      "fb": "Nailed it. Respectful, and it stops the same complaint happening again.",
      "d": -10
     },
     {
      "t": "Thanks, Mr Collins. Maybe give the booking terms a proper read next time, and then there won't be any surprises at checkout.",
      "ok": false,
      "fb": "Sarcasm at the end wipes out everything good you did.",
      "d": 20
     },
     {
      "t": "Thanks for staying with us, Mr Collins! Have a good one, safe travels, and we hope to see you back again soon!",
      "ok": false,
      "fb": "Too breezy for a guest who's still annoyed.",
      "d": 5
     }
    ],
    "after": false
   }
  ]
 },
 {
  "floor": "Penthouse",
  "dial": "PH",
  "place": "Lobby · VIP arrival",
  "time": "6:30pm",
  "who": "Caroline and Michael Fitzgerald",
  "sub": "Platinum members · 14th stay · 10th wedding anniversary tonight",
  "img": "fitzgeralds",
  "clip": "ph-caroline",
  "speaker": "Caroline Fitzgerald",
  "dur": "0:14",
  "mood": 85,
  "note": "The hotel is oversold because of a conference. No suites, and no rooms of any type, are free tonight.",
  "stars5": "Our suite was double-booked on our anniversary. We should have been furious. Instead the team turned it into the best night of the trip. See you for our 11th.",
  "reviewer": "Caroline F., Surrey",
  "why": "You stayed calm, knew when to escalate, and stayed with the guests through the fix.",
  "tip": "Escalating isn't handing over. Stay in the room.",
  "max": 5,
  "phone": false,
  "script": "We've been coming here for years. I booked the River View Suite in August for tonight, our tenth anniversary. And now you're telling me there's no room? At all? Do you know how many nights we've spent in this hotel?",
  "id": "L6",
  "steps": [
   {
    "name": "Listen",
    "q": "Michael cuts in: \"This is ridiculous.\" Caroline keeps going. What do you do?",
    "opts": [
     {
      "t": "Let them both finish, then: \"You booked this suite months ago for your anniversary, and it isn't available. Is that right?\"",
      "ok": true,
      "fb": "Great! You let them vent and showed you understood why tonight matters.",
      "d": -10
     },
     {
      "t": "Can I just stop you there for a moment? I think it'll help if I explain exactly what's happened tonight.",
      "ok": false,
      "fb": "Interrupting a furious guest adds fuel.",
      "d": 10
     },
     {
      "t": "I'm afraid the hotel is oversold tonight, so there's nothing I can do.",
      "ok": false,
      "fb": "'Nothing I can do' is the worst thing a VIP can hear.",
      "d": 15
     }
    ],
    "after": false
   },
   {
    "name": "Apologise",
    "q": "What do you say?",
    "opts": [
     {
      "t": "I'm truly sorry. Tonight should be special, and we've let you down.",
      "ok": true,
      "fb": "Great! Big problem, real apology. No excuses.",
      "d": -10
     },
     {
      "t": "On behalf of the hotel, I apologise for any inconvenience this may have caused you both.",
      "ok": false,
      "fb": "Corporate phrases sound cold when someone's anniversary is ruined.",
      "d": 10
     },
     {
      "t": "I'm sorry, it's the conference this week. Every room in the hotel is booked, so we're completely full.",
      "ok": false,
      "fb": "The conference is our problem, not theirs.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Escalate",
    "q": "Moving guests to another hotel needs the Duty Manager. What do you do?",
    "opts": [
     {
      "t": "I want to get this right, so I'm bringing in our Duty Manager, Leanne. Can I get you a drink in the lounge while I do?",
      "ok": true,
      "fb": "Great! You knew it was above your authority, and you didn't leave them standing at the desk.",
      "d": -10
     },
     {
      "t": "Leave it with me. I'll find you a room somehow, even if I have to move someone else.",
      "ok": false,
      "fb": "There isn't one. Promising it sets up a second disappointment.",
      "d": 15
     },
     {
      "t": "The best thing is to email our guest relations team tonight. They handle compensation and will get back to you within 48 hours.",
      "ok": false,
      "fb": "Sending a VIP to an email address at 6:30pm on their anniversary? No.",
      "d": 20
     }
    ],
    "after": true
   },
   {
    "name": "Solve",
    "q": "Leanne has approved a package. Which do you present?",
    "opts": [
     {
      "t": "River View Suite at Strand House tonight, on us, with a car, dinner and champagne. Then a Penthouse suite here tomorrow, at your original rate.",
      "ok": true,
      "fb": "Great! This is how hotels 'walk' a guest well: a comparable room, transport, extras, and a clear way back.",
      "d": -30
     },
     {
      "t": "We've found you a standard room at Strand House, plus a £50 bar credit.",
      "ok": false,
      "fb": "They booked a suite for a once-in-a-decade night. This feels like a downgrade.",
      "d": 10
     },
     {
      "t": "We'll refund your whole stay in full, including the deposit, and cover a taxi so you can find somewhere you'd prefer.",
      "ok": false,
      "fb": "Money back doesn't give them anywhere to sleep tonight.",
      "d": 10
     }
    ],
    "after": false
   },
   {
    "name": "Thank",
    "q": "How do you finish?",
    "opts": [
     {
      "t": "Thank you for letting us put this right. Leanne will call you at 8, and I'll meet you at the door tomorrow. Happy anniversary.",
      "ok": true,
      "fb": "Nailed it. Grateful, personal, and a follow-up they can count on.",
      "d": -15
     },
     {
      "t": "Thank you both so much for being so understanding tonight. I know it's not what you planned, and we really appreciate it.",
      "ok": false,
      "fb": "They haven't been understanding. They've been furious. Thank them for something real.",
      "d": 5
     },
     {
      "t": "Thanks so much, and enjoy Strand House. We'd really appreciate it if you didn't leave a bad review, as we've tried really hard to fix it tonight.",
      "ok": false,
      "fb": "Never ask for a review, good or bad. It makes it about the hotel.",
      "d": 15
     }
    ],
    "after": false
   }
  ]
 }
];

window.CLIPS = {
  "w01-leanne": { who: "Leanne Walsh", role: "Duty Manager", img: "leanne", dur: "0:21",
    text: "Hi, welcome to The Grand Embankment. I'm Leanne, I'm on duty tonight. Here's the thing about this job: things will go wrong. Rooms won't be ready, the kitchen will be slow, someone will be charged for a Coke they didn't drink. Guests don't remember the problem. They remember how you handled it. Let's get you ready." },
  "ph-leanne": { who: "Leanne Walsh", role: "Duty Manager", img: "leanne", dur: "0:08",
    text: "Thanks for grabbing me. I've spoken to Strand House. You present it, you've built the trust. I'll be right beside you." }
};

window.TRAINING = {
  poll: {
    q: "A guest marches up to the desk and says, \"This is unacceptable.\" What's your first move?",
    opts: [
      { t: "Explain what happened and why", fb: "Very natural. But an explanation too early sounds like an excuse." },
      { t: "Fix it as fast as possible", fb: "Good instinct, just not first. If you don't know the real problem, you might fix the wrong thing." },
      { t: "Let them say everything first", best: true, fb: "That's where it starts. It's the L in LAST." },
      { t: "Get a manager", fb: "Sometimes, yes. But you can handle most complaints yourself, and guests like that." }
    ],
    end: "Let's look at a simple model you can use with any guest."
  },
  why: {
    lead: "Most unhappy guests never tell staff. They just don't come back, or they tell everyone in an online review.",
    body: [
      "A guest who complains is giving you a chance to fix it while they're still in the building.",
      "Handle it well, and many recovered guests end up more loyal than if nothing had gone wrong."
    ],
    call: "Your job isn't to win the argument. It's to win the guest back."
  },
  last: [
    { l: "L", w: "Listen", says: "Let them finish. Ask one question. Repeat it back.", trap: "Jumping in with the policy." },
    { l: "A", w: "Apologise", says: "Say sorry for their experience. You don't have to admit fault to be sincere.", trap: "\"Sorry, but...\" or blaming another team." },
    { l: "S", w: "Solve", says: "Offer a real fix with a time, or two options to choose from.", trap: "Promising something you can't deliver." },
    { l: "T", w: "Thank", says: "Thank them for telling you, then follow up.", trap: "Fixing it and never checking back." }
  ],
  match: {
    eg: [["\"This room is a joke.\"", "They expected a view and got a wall."], ["\"I've been waiting forever.\"", "They're late for something."]],
    lines: ["\"Your Wi-Fi is useless.\"", "\"I was told the pool was open.\"", "\"There's a stain on the towel.\""],
    needs: ["I have a video call in 20 minutes.", "I promised the kids a swim before dinner.", "I want to know the room is properly clean.", "I want a refund.", "I want to speak to the general manager."],
    ans: [0, 1, 2],
    ok: "Great! Find the need and the fix gets much easier.",
    no: "Maybe, but nothing they said points to that yet. Ask before you assume."
  },
  sort: [
    { t: "I'm sorry this has spoiled your evening.", real: true, why: "Sincere and about their experience." },
    { t: "Sorry if you feel that way.", real: false, why: "The 'if' puts it back on them." },
    { t: "Sorry, but it's hotel policy.", real: false, why: "The 'but' cancels the apology." },
    { t: "I'm really sorry you waited so long.", real: true, why: "Specific and owned." },
    { t: "Sorry, housekeeping must have missed it.", real: false, why: "It blames another team." },
    { t: "I'm sorry, that's not the stay we want for you.", real: true, why: "Owns it on behalf of the hotel." }
  ],
  can: ["Move a guest to another available room of the same type", "Offer late checkout up to 1pm", "Waive charges or give credits up to £75 per stay (food, drinks, minibar, a breakfast)", "Flag a room as priority with housekeeping", "Store luggage and give access to the wellness centre showers"],
  call: ["Anything over £75, refunds, or free nights", "Moving a guest to another hotel (\"walking\" a guest)", "Any threat, abuse or safety issue"],
  order: {
    intro: "A guest says the air con in their room is broken. Put the four replies in order.",
    items: [
      { t: "\"So it's been blowing warm air since you got back this afternoon?\"", s: "Listen" },
      { t: "\"I'm sorry, that's the last thing you want in this heat.\"", s: "Apologise" },
      { t: "\"I can move you to 1407 right now, or have engineering there in 15 minutes. Which suits?\"", s: "Solve" },
      { t: "\"Thanks for letting us know. I'll call you in half an hour to check you're comfortable.\"", s: "Thank" }
    ],
    start: [2, 0, 3, 1]
  }
};

window.CHECK = [
  { q: "A guest says, \"I want to speak to your manager,\" before telling you anything. What do you do first?",
    opts: [
      { t: "Ask what's happened, and offer to fetch the manager if they'd still prefer.", ok: true, fb: "Great! You keep the door open without blocking their request." },
      { t: "Explain that the manager is busy right now, but you're more than happy to help them instead.", fb: "That blocks them and starts a fight." },
      { t: "Go straight off to find the manager, without asking the guest anything about what's happened.", fb: "Fine if they insist, but you've lost the chance to fix it yourself." }
    ] },
  { q: "Which of these can you do without the Duty Manager?",
    opts: [
      { t: "Give a guest a free night", fb: "A free night is over your £75 limit." },
      { t: "Waive a £28 breakfast charge", ok: true, fb: "Great! It's under £75, so it's your call." },
      { t: "Move a guest to another hotel", fb: "Walking a guest always needs the Duty Manager." }
    ] },
  { q: "A guest starts swearing at you. What do you do?",
    opts: [
      { t: "Keep smiling and carry on. Being sworn at now and then is just part of working on the front desk.", fb: "Angry is OK. Abuse isn't, and you don't have to take it." },
      { t: "Tell them firmly to calm down, or they'll have to leave.", fb: "That escalates it. Set the boundary calmly instead." },
      { t: "Calmly say you can't continue while they speak to you like that, and get the Duty Manager.", ok: true, fb: "Great! A calm boundary, then bring in support." }
    ] }
];
