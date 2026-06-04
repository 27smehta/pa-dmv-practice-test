// ==========================================
// PA DMV Practice Test - Questions & Signs DB
// ==========================================

const questions = [
  {
    "id_in_chapter": 1,
    "category": "signs",
    "question": "WHEN YOU SEE THIS SIGN, YOU MUST:",
    "options": [
      "Stop completely, check for pedestrians, and cross traffic",
      "Slow down without coming to a complete stop",
      "Stop completely and wait for a green light",
      "Slow down and check for traffic"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Stop completely, check for pedestrians, and cross traffic.",
    "id": 1,
    "image": "assets/signs/stop.jpg"
  },
  {
    "id_in_chapter": 2,
    "category": "signs",
    "question": "THIS IS THE SHAPE AND COLOR OF A __________ SIGN.",
    "options": [
      "Stop",
      "Wrong Way",
      "Yield",
      "Do not enter"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Yield.",
    "id": 2,
    "image": "assets/signs/yield.jpg"
  },
  {
    "id_in_chapter": 3,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "Stop",
      "No U-Turn",
      "Yield",
      "Do not enter"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Do not enter.",
    "id": 3,
    "image": "assets/signs/do-not-enter.jpg"
  },
  {
    "id_in_chapter": 4,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "No U-Turn",
      "No Turning",
      "No left turn",
      "No right turn"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: No U-Turn.",
    "id": 4,
    "image": "assets/signs/no-u-turn.jpg"
  },
  {
    "id_in_chapter": 5,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "No U-Turn",
      "No left turn",
      "No right turn",
      "No turning"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: No right turn.",
    "id": 5,
    "image": "assets/signs/no-right-turn.jpg"
  },
  {
    "id_in_chapter": 6,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "You must turn left or right",
      "You are approaching a T-intersection",
      "The road that you are on intersects with a divided highway",
      "Designates an overpass above a divided highway"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The road that you are on intersects with a divided highway.",
    "id": 6,
    "image": "assets/signs/divided-highway.jpg"
  },
  {
    "id_in_chapter": 7,
    "category": "signs",
    "question": "YOU NEED TO USE EXTRA CAUTION WHEN DRIVING NEAR A PEDESTRIAN USING A WHITE CANE BECAUSE:",
    "options": [
      "He or she is deaf",
      "He or she has a mental disability",
      "He or she is blind",
      "He or she has a walking problem"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: He or she is blind.",
    "id": 7
  },
  {
    "id_in_chapter": 8,
    "category": "signs",
    "question": "WHEN DRIVING NEAR A BLIND PEDESTRIAN WHO IS CARRYING A WHITE CANE OR USING A GUIDE DOG, YOU SHOULD:",
    "options": [
      "Slow down and be prepared to stop",
      "Take the right-of-way",
      "Proceed normally",
      "Drive away quickly DIVIDED HIGHWAY --- Page 2 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down and be prepared to stop.",
    "id": 8
  },
  {
    "id_in_chapter": 9,
    "category": "signs",
    "question": "IF THERE ARE NO SIGNALS AT A RAILROAD CROSSING, YOU SHOULD:",
    "options": [
      "Slow down and prepare to stop if you see or hear a train approaching",
      "Proceed as quickly as possible over the tracks",
      "Proceed through the crossing at a normal rate",
      "Proceed slowly over the tracks"
    ],
    "correctAnswer": 0,
    "explanation": "A circular yellow sign with a black X warns that a railroad crossing is ahead. Look and listen.",
    "image": "assets/signs/railroad-crossing-ahead.jpg",
    "id": 9
  },
  {
    "id_in_chapter": 10,
    "category": "signs",
    "question": "YOU MAY DRIVE AROUND THE GATES AT A RAILROAD CROSSING:",
    "options": [
      "When the train has passed",
      "Never",
      "When the lights have stopped flashing",
      "When other drivers drive around the gates"
    ],
    "correctAnswer": 1,
    "explanation": "A circular yellow sign with a black X warns that a railroad crossing is ahead. Look and listen.",
    "image": "assets/signs/railroad-crossing-ahead.jpg",
    "id": 10
  },
  {
    "id_in_chapter": 11,
    "category": "signs",
    "question": "IF YOU SEE THIS SIGN ABOVE YOUR LANE, YOU:",
    "options": [
      "May not exit the freeway in this lane",
      "May continue through the interchange or exit the freeway in this lane",
      "May stay in this lane and continue through the interchange",
      "Must exit the freeway if you stay in this lane"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Must exit the freeway if you stay in this lane.",
    "id": 11,
    "image": "assets/signs/exit-only-highway-sign.jpg"
  },
  {
    "id_in_chapter": 12,
    "category": "signs",
    "question": "HIGHWAY AND EXPRESSWAY GUIDE SIGNS ARE :",
    "options": [
      "Orange with black letters",
      "Green with white letters",
      "Yellow with black letters",
      "Red with white letters"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Green with white letters.",
    "id": 12,
    "image": "assets/signs/highway-guide-sign.jpg"
  },
  {
    "id_in_chapter": 13,
    "category": "signs",
    "question": "THIS SIGN IS USED TO WARN DRIVERS ABOUT:",
    "options": [
      "Upcoming intersections",
      "Road construction",
      "Road curves ahead",
      "Changes in traffic lanes"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Road curves ahead.",
    "id": 13,
    "image": "assets/signs/right-curve.jpg"
  },
  {
    "id_in_chapter": 14,
    "category": "signs",
    "question": "THIS SIGN TELLS YOU THAT:",
    "options": [
      "No turns are allowed on this road",
      "The road narrows ahead",
      "There are a series of curves ahead",
      "The road may be slippery when wet"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: There are a series of curves ahead.",
    "id": 14,
    "image": "assets/signs/winding-road.jpg"
  },
  {
    "id_in_chapter": 15,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "Left curve ahead",
      "Series of curves",
      "S curved ahead",
      "Slippery when wet"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slippery when wet.",
    "id": 15,
    "image": "assets/signs/slippery-when-wet.jpg"
  },
  {
    "id_in_chapter": 16,
    "category": "signs",
    "question": "THIS SIGN INDICATES THAT:",
    "options": [
      "There is a steep hill ahead",
      "No trucks are allowed on the hill",
      "A logging road is ahead",
      "There are trucks on the hill"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: There is a steep hill ahead.",
    "id": 16,
    "image": "assets/signs/hill-downgrade.jpg"
  },
  {
    "id_in_chapter": 17,
    "category": "signs",
    "question": "A YELLOW AND BLACK DIAMOND-SHAPED SIGN:",
    "options": [
      "Warns you about conditions on or near the road",
      "Helps direct you to cities and towns ahead",
      "Tells you about traffic laws and regulations",
      "Tells you about road construction ahead --- Page 3 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Warns you about conditions on or near the road.",
    "id": 17,
    "image": "assets/signs/traffic-signal-ahead.jpg"
  },
  {
    "id_in_chapter": 18,
    "category": "signs",
    "question": "THE SIGN WITH THIS SHAPE AND COLOR IS A _____________ SIGN.",
    "options": [
      "No passing zone",
      "Wrong way",
      "Railroad crossing",
      "Stop"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: No passing zone.",
    "id": 18,
    "image": "assets/signs/no-passing-zone.jpg"
  },
  {
    "id_in_chapter": 19,
    "category": "signs",
    "question": "WHICH OF THESE SIGNS IS USED TO SHOW THE END OF A DIVIDED HIGHWAY?",
    "options": [
      "2",
      "4",
      "3",
      "1"
    ],
    "correctAnswer": 0,
    "explanation": "Indicates that you are on or approaching a divided highway. Keep to the right of the divider.",
    "image": "assets/signs/divided-highway.jpg",
    "id": 19
  },
  {
    "id_in_chapter": 20,
    "category": "signs",
    "question": "THIS SIGN IS USED TO WARN DRIVERS ABOUT:",
    "options": [
      "Lane ends, merge left",
      "Road curves ahead",
      "Upcoming intersections",
      "Road construction"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Lane ends, merge left.",
    "id": 20,
    "image": "assets/signs/lane-ends-merge-left.jpg"
  },
  {
    "id_in_chapter": 21,
    "category": "signs",
    "question": "THIS SIGN SHOWS ONE TYPE OF:",
    "options": [
      "Intersection",
      "Road curve",
      "Right turn",
      "Lane change"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Intersection.",
    "id": 21,
    "image": "assets/signs/cross-road.jpg"
  },
  {
    "id_in_chapter": 22,
    "category": "signs",
    "question": "THIS SIGN SHOWS ONE TYPE OF:",
    "options": [
      "Right turn",
      "Intersection",
      "Lane change",
      "Road curve"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Intersection.",
    "id": 22,
    "image": "assets/signs/side-road.jpg"
  },
  {
    "id_in_chapter": 23,
    "category": "signs",
    "question": "WHAT SHOULD YOU BE MOST CONCERNED ABOUT WHEN YOU SEE THIS SIGN?",
    "options": [
      "Driving with your headlights out of alignment because one side of your car is higher than the other",
      "Damaging a tire, if you drift onto the shoulder",
      "Hydroplaning, if the shoulder has water on it",
      "Losing control of your vehicle, if you drift onto the shoulder, because of a drop off"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Losing control of your vehicle, if you drift onto the shoulder, because of a drop off.",
    "id": 23,
    "image": "assets/signs/shoulder-drop-off.jpg"
  },
  {
    "id_in_chapter": 24,
    "category": "signs",
    "question": "WHAT IS THE MEANING OF THIS SIGN?",
    "options": [
      "The traffic signal ahead is red",
      "The traffic signal ahead is broken",
      "The traffic signal ahead is green",
      "There is a traffic signal ahead"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: There is a traffic signal ahead.",
    "id": 24,
    "image": "assets/signs/traffic-signal-ahead.jpg"
  },
  {
    "id_in_chapter": 25,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "Divided highway ends",
      "One-way street begins",
      "One-way street ends",
      "Divided highway begins"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Divided highway begins.",
    "id": 25,
    "image": "assets/signs/divided-highway-begins.jpg"
  },
  {
    "id_in_chapter": 26,
    "category": "signs",
    "question": "FROM TOP TO BOTTOM, THE FOLLOWING IS THE PROPER ORDER FOR TRAFFIC LIGHTS:",
    "options": [
      "Red, yellow, green",
      "Red, green, yellow",
      "Green, red, yellow",
      "Green, yellow, red LANE ENDS MERGE LEFT 12 3 4 LANE ENDS MERGE LEFT --- Page 4 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Red, yellow, green.",
    "id": 26
  },
  {
    "id_in_chapter": 27,
    "category": "signs",
    "question": "IF A GREEN ARROW TURNS INTO A GREEN LIGHT, YOU:",
    "options": [
      "May still turn but you must yield to oncoming traffic",
      "May no longer turn and must proceed straight",
      "Still have the right of way to turn",
      "No longer have to turn the way the arrow indicates"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: May still turn but you must yield to oncoming traffic.",
    "id": 27
  },
  {
    "id_in_chapter": 28,
    "category": "signs",
    "question": "A STEADY YELLOW LIGHT AT AN INTERSECTION MEANS:",
    "options": [
      "Go",
      "Yield to other cars",
      "Slow down and prepare to stop",
      "Stop"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down and prepare to stop.",
    "id": 28
  },
  {
    "id_in_chapter": 29,
    "category": "signs",
    "question": "A FLASHING YELLOW LIGHT MEANS THAT YOU SHOULD:",
    "options": [
      "Slow down and proceed with care",
      "Continue through if the way is clear",
      "Stop and proceed when a green light appears",
      "Stop and proceed when the way is clear"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down and proceed with care.",
    "id": 29
  },
  {
    "id_in_chapter": 30,
    "category": "signs",
    "question": "YOU MUST STOP WHEN YOU SEE A:",
    "options": [
      "Flashing red light",
      "Steady yellow light",
      "Yellow arrow",
      "Flashing yellow light"
    ],
    "correctAnswer": 0,
    "explanation": "An octagonal (eight-sided) red sign is always a STOP sign. You must come to a complete stop before the stop line, crosswalk, or intersection.",
    "image": "assets/signs/stop.jpg",
    "id": 30
  },
  {
    "id_in_chapter": 31,
    "category": "signs",
    "question": "A STEADY GREEN LIGHT AT AN INTERSECTION MEANS THAT YOU:",
    "options": [
      "Must slow down and prepare to stop",
      "Must stop and check for oncoming traffic before proceeding",
      "May drive through the intersection if the road is clear",
      "May not turn right"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: May drive through the intersection if the road is clear.",
    "id": 31
  },
  {
    "id_in_chapter": 32,
    "category": "signs",
    "question": "A STEADY YELLOW LIGHT MEANS THAT A _______ LIGHT WILL SOON APPEAR.",
    "options": [
      "Flashing yellow",
      "Steady green",
      "Steady red",
      "Flashing red"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Steady red.",
    "id": 32
  },
  {
    "id_in_chapter": 33,
    "category": "signs",
    "question": "YOU MAY CONTINUE CAREFULLY THROUGH A YELLOW LIGHT IF:",
    "options": [
      "There is an emergency vehicle crossing your lane",
      "There are no pedestrians crossing",
      "You are turning right",
      "You are within the intersection"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: You are within the intersection.",
    "id": 33
  },
  {
    "id_in_chapter": 34,
    "category": "signs",
    "question": "YOU MAY TURN LEFT AT A RED LIGHT IF:",
    "options": [
      "There is no traffic coming in the opposite direction",
      "You are turning from a two-way street onto a one-way street",
      "You are turning from a one-way street onto another one-way street",
      "The car in front of you turns left"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: You are turning from a one-way street onto another one-way street.",
    "id": 34
  },
  {
    "id_in_chapter": 35,
    "category": "signs",
    "question": "IF A TRAFFIC LIGHT IS BROKEN OR NOT FUNCTIONING YOU SHOULD: A Stop and wait for it to be repaired B Stop and wait for a police officer to arrive",
    "options": [
      "Continue as if it were a four-way stop sign",
      "Continue as you normally would --- Page 5 ---",
      "Stop first and check for traffic and pedestrians",
      "Have a right turn red arrow"
    ],
    "correctAnswer": 2,
    "explanation": "An octagonal (eight-sided) red sign is always a STOP sign. You must come to a complete stop before the stop line, crosswalk, or intersection.",
    "image": "assets/signs/stop.jpg",
    "id": 35
  },
  {
    "id_in_chapter": 37,
    "category": "signs",
    "question": "WHEN MAKING A RIGHT TURN ON A GREEN LIGHT, YOU MUST:",
    "options": [
      "Maintain normal driving speed",
      "Stop and look for oncoming traffic",
      "Yield to pedestrians",
      "Increase your normal driving speed"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Yield to pedestrians.",
    "id": 36
  },
  {
    "id_in_chapter": 38,
    "category": "signs",
    "question": "THE SPEED LIMIT IS _______ MILES PER HOUR WHEN THE YELLOW LIGHTS ARE FLASHING ON THE SCHOOL ZONE SPEED SIGN.",
    "options": [
      "25",
      "15",
      "20",
      "35"
    ],
    "correctAnswer": 1,
    "explanation": "A pentagon-shaped yellow-green sign warns that a school zone or school crossing is ahead.",
    "image": "assets/signs/school-crossing-ahead.jpg",
    "id": 37
  },
  {
    "id_in_chapter": 39,
    "category": "signs",
    "question": "A FLASHING RED LIGHT AT A RAILROAD CROSSING MEANS:",
    "options": [
      "Stop, do not proceed until signals are completed",
      "Slow down and proceed if clear",
      "Proceed with caution",
      "You have the right-of-way"
    ],
    "correctAnswer": 0,
    "explanation": "A circular yellow sign with a black X warns that a railroad crossing is ahead. Look and listen.",
    "image": "assets/signs/railroad-crossing-ahead.jpg",
    "id": 38
  },
  {
    "id_in_chapter": 40,
    "category": "signs",
    "question": "THIS GREEN ARROW ON A LANE USE CONTROL SIGNAL MEANS THAT:",
    "options": [
      "You may use this lane",
      "No traffic is allowed in this lane",
      "You have the right-of-way",
      "You must merge into this lane"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: You may use this lane.",
    "svg": "<svg class=\"sign-svg\" viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"15\" y=\"15\" width=\"90\" height=\"90\" rx=\"12\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"3\" /><rect x=\"22\" y=\"22\" width=\"76\" height=\"76\" rx=\"8\" fill=\"#0f172a\" /><path d=\"M60,35 L60,80 M42,62 L60,80 L78,62\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" filter=\"drop-shadow(0 0 8px rgba(16, 185, 129, 0.8))\" /></svg>",
    "id": 39
  },
  {
    "id_in_chapter": 41,
    "category": "signs",
    "question": "THIS SIGN MEANS:",
    "options": [
      "Pedestrians ahead",
      "End of construction zone",
      "School crossing ahead",
      "Flagger ahead"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Flagger ahead.",
    "id": 40,
    "image": "assets/signs/flagger-ahead.jpg"
  },
  {
    "id_in_chapter": 42,
    "category": "signs",
    "question": "THIS SIGN MEANS THAT:",
    "options": [
      "A community service group is picking up trash along the highway ahead",
      "Workers are on or very close to the road in the work zone ahead",
      "Children are at play ahead",
      "There is a pedestrian crosswalk ahead"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Workers are on or very close to the road in the work zone ahead.",
    "id": 41,
    "image": "assets/signs/workers-ahead.jpg"
  },
  {
    "id_in_chapter": 43,
    "category": "signs",
    "question": "WHEN AN ARROW PANEL IN A WORK ZONE SHOWS EITHER OF THE FOL LOWING PATTERNS, IT MEANS:",
    "options": [
      "The bulbs on the sign are burned out",
      "Drive with caution",
      "Changes lanes immediately",
      "Tune your radio to a station that gives traffic updates"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Drive with caution.",
    "id": 42,
    "svg": "<svg class=\"sign-svg\" viewBox=\"0 0 120 120\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"10\" y=\"25\" width=\"100\" height=\"70\" rx=\"6\" fill=\"#1e293b\" stroke=\"#475569\" stroke-width=\"3\"/><line x1=\"30\" y1=\"95\" x2=\"20\" y2=\"115\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"95\" x2=\"100\" y2=\"115\" stroke=\"#475569\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"37\" r=\"7\" fill=\"#f59e0b\" filter=\"drop-shadow(0 0 6px #f59e0b)\"/><circle cx=\"100\" cy=\"37\" r=\"7\" fill=\"#f59e0b\" filter=\"drop-shadow(0 0 6px #f59e0b)\"/><circle cx=\"20\" cy=\"83\" r=\"7\" fill=\"#f59e0b\" filter=\"drop-shadow(0 0 6px #f59e0b)\"/><circle cx=\"100\" cy=\"83\" r=\"7\" fill=\"#f59e0b\" filter=\"drop-shadow(0 0 6px #f59e0b)\"/></svg>"
  },
  {
    "id_in_chapter": 44,
    "category": "signs",
    "question": "THE CENTER LANE IN THE ILLUSTRATION IS USED FOR:",
    "options": [
      "Regular travel",
      "Left turns only",
      "Passing only",
      "Emergency vehicles only ROAD WORK AHEAD --- Page 6 ---"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Left turns only.",
    "id": 43,
    "image": "assets/signs/center-turn-lane.jpg"
  },
  {
    "id_in_chapter": 45,
    "category": "signs",
    "question": "YOU MAY PASS IF THE LINE DIVIDING TWO LANES IS A ___________ LINE.",
    "options": [
      "Broken white",
      "Double solid yellow",
      "Solid yellow",
      "Solid white"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Broken white.",
    "id": 44
  },
  {
    "id_in_chapter": 46,
    "category": "signs",
    "question": "LANES OF TRAFFIC MOVING IN THE SAME DIRECTION ARE DIVIDED BY ____ LINES.",
    "options": [
      "Yellow",
      "White",
      "Red",
      "Black"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: White.",
    "id": 45
  },
  {
    "id_in_chapter": 47,
    "category": "signs",
    "question": "YOU MAY NOT PASS ANOTHER CAR ON EITHER SIDE OF A _______ CENTERLINE.",
    "options": [
      "Combination solid and broken yellow",
      "Single broken yellow",
      "Double solid yellow",
      "Single broken white"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Double solid yellow.",
    "id": 46
  },
  {
    "id_in_chapter": 48,
    "category": "signs",
    "question": "YOU MAY CROSS SOLID YELLOW LINES:",
    "options": [
      "To pass traffic moving in the same direction",
      "During daylight hours only",
      "At any time",
      "When making turns"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: When making turns.",
    "id": 47
  },
  {
    "id_in_chapter": 49,
    "category": "signs",
    "question": "THE ROAD EDGE ON THE RIGHT SIDE IS MARKED BY A ___________ LINE.",
    "options": [
      "Broken white",
      "Solid yellow",
      "Solid white",
      "Broken yellow audio"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Solid white.",
    "id": 48
  },
  {
    "id_in_chapter": 50,
    "category": "signs",
    "question": "LANES OF TRAFFIC MOVING IN THE OPPOSITE DIRECTION ARE DIVIDED BY ____ LINES.",
    "options": [
      "White",
      "Red",
      "Black",
      "Yellow"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Yellow.",
    "id": 49
  },
  {
    "id_in_chapter": 51,
    "category": "signs",
    "question": "WHEN YOU SEE THIS BLACK AND YELLOW SIGN, IT MEANS:",
    "options": [
      "The road to the right is for one-way traffic only",
      "Detour to the right because of road construction",
      "Slow down because the road ahead changes direction at an extreme angle",
      "There is a cross road ahead on your right"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down because the road ahead changes direction at an extreme angle.",
    "id": 50,
    "image": "assets/signs/one-direction-arrow.jpg"
  },
  {
    "id_in_chapter": 52,
    "category": "signs",
    "question": "WHEN YOU SEE THIS SIGN, IT MEANS:",
    "options": [
      "There is an object on the roadway",
      "Traffic is coming from the right",
      "The road is curving sharply to the left",
      "There is a merge point ahead"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The road is curving sharply to the left.",
    "id": 51,
    "image": "assets/signs/sharp-left-turn.jpg"
  },
  {
    "id_in_chapter": 53,
    "category": "signs",
    "question": "AT AN INTERSECTION CONTROLLED BY A STOP SIGN, IF YOU CAN\u2019T GET A GOOD VIEW OF CROSS-STREET TRAFFIC WHEN YOU STOP BEHIND THE WHITE TOP BAR PAINTED ON THE PAVEMENT, YOU SHOULD:",
    "options": [
      "Wait 5 seconds, then proceed.",
      "Sound your horn before proceeding",
      "Put down your windows, listen for traffic, and then proceed",
      "Pull forward slowly, check for traffic and pedestrians, and proceed when clear --- Page 7 ---"
    ],
    "correctAnswer": 3,
    "explanation": "An octagonal (eight-sided) red sign is always a STOP sign. You must come to a complete stop before the stop line, crosswalk, or intersection.",
    "image": "assets/signs/stop.jpg",
    "id": 52
  },
  {
    "id_in_chapter": 54,
    "category": "signs",
    "question": "THE POSTED SPEED LIMITS SHOW:",
    "options": [
      "The minimum legal speed limit",
      "The exact speed at which you must travel to avoid a ticket",
      "The maximum safe speed under ideal road and weather conditions",
      "The maximum safe speed under all road conditions"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The maximum safe speed under ideal road and weather conditions.",
    "id": 53
  },
  {
    "id_in_chapter": 55,
    "category": "signs",
    "question": "A HIGHWAY WITH TWO-WAY TRAFFIC IS MARKED BY WHICH OF THESE SIGNS?",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 3.",
    "id": 54,
    "image": "assets/signs/two-way-traffic-ahead.jpg"
  },
  {
    "id_in_chapter": 56,
    "category": "signs",
    "question": "FROM THE CENTER LANE, WHAT MANEUVERS CAN YOU PERFORM?",
    "options": [
      "Make left turns",
      "Make U-turns",
      "Pass slower-moving traffic",
      "All of the above"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Make left turns.",
    "id": 55,
    "image": "assets/signs/center-turn-lane.jpg"
  },
  {
    "id_in_chapter": 57,
    "category": "signs",
    "question": "WHICH OF THESE SIGNS MEANS THAT DRIVERS SHOULD KEEP TO THE RIGHT?",
    "options": [
      "2",
      "1",
      "3",
      "4 LANE ENDS MERGE LEFT 12 3 4 LANE ENDS MERGE LEFT 12 3 4 --- Page 8 ---"
    ],
    "correctAnswer": 0,
    "explanation": "Directs you to keep your vehicle to the right side of an upcoming traffic island, barrier, or median divider.",
    "image": "assets/signs/keep-right.jpg",
    "id": 56
  },
  {
    "id_in_chapter": 1,
    "category": "laws",
    "question": "TEENAGE DRIVERS ARE MORE LIKELY TO BE INVOLVED IN A CRASH WHEN:",
    "options": [
      "They are driving with their pet as a passenger",
      "They are driving with adult passengers",
      "They are driving with teenage passengers",
      "They are driving without any passengers"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: They are driving with teenage passengers.",
    "id": 57
  },
  {
    "id_in_chapter": 2,
    "category": "laws",
    "question": "DRIVERS WHO EAT AND DRINK WHILE DRIVING:",
    "options": [
      "Have no driving errors",
      "Have trouble driving slow",
      "Are better drivers because they are not hungry",
      "Have trouble controlling their vehicles"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Have trouble controlling their vehicles.",
    "id": 58
  },
  {
    "id_in_chapter": 3,
    "category": "laws",
    "question": "PREPARING TO SMOKE AND SMOKING WHILE DRIVING:",
    "options": [
      "Do not affect driving abilities",
      "Help maintain driver alertness",
      "Are distracting activities",
      "Are not distracting activities"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Are distracting activities.",
    "id": 59
  },
  {
    "id_in_chapter": 4,
    "category": "laws",
    "question": "THE TOP MAJOR CRASH TYPE FOR 16 YEAR OLD DRIVERS IN PENNSYLVANIA IS:",
    "options": [
      "Single vehicle/run-off-the-road",
      "Being sideswiped on an interstate",
      "Driving in reverse on a side street",
      "Driving on the shoulder of a highway"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Single vehicle/run-off-the-road.",
    "id": 60
  },
  {
    "id_in_chapter": 5,
    "category": "laws",
    "question": "WHEN PASSING A BICYCLIST, YOU SHOULD:",
    "options": [
      "Blast your horn to alert the bicyclist",
      "Move as far left as possible",
      "Remain in the center of the lane",
      "Put on your four-way flashers"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Move as far left as possible.",
    "id": 61
  },
  {
    "id_in_chapter": 6,
    "category": "laws",
    "question": "WHEN YOU DRIVE THROUGH AN AREA WHERE CHILDREN ARE PLAYING, YOU SHOULD EXPECT THEM:",
    "options": [
      "To know when it is safe to cross",
      "To stop at the curb before crossing the street",
      "To run out in front of you without looking",
      "Not to cross unless they are with an adult"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: To run out in front of you without looking.",
    "id": 62
  },
  {
    "id_in_chapter": 7,
    "category": "laws",
    "question": "IF YOU ARE DRIVING BEHIND A MOTORCYCLE, YOU MUST:",
    "options": [
      "Allow the motorcycle to use a complete lane",
      "Drive on the shoulder beside the motorcycle",
      "Allow the motorcycle to use only half a lane",
      "Pass in the same lane where the motorcycle is driving"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Allow the motorcycle to use a complete lane.",
    "id": 63
  },
  {
    "id_in_chapter": 8,
    "category": "laws",
    "question": "WHEN TRAVELING BEHIND A MOTORCYCLE:",
    "options": [
      "Allow a following distance of at least 2 car lengths",
      "Allow at least 2 seconds of following distance",
      "Allow at least 4 seconds of following distance",
      "Allow a following distance of at least 4 motorcycle lengths --- Page 2 ---"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Allow at least 4 seconds of following distance.",
    "id": 64
  },
  {
    "id_in_chapter": 9,
    "category": "laws",
    "question": "YOU NEED TO USE EXTRA CAUTION WHEN DRIVING NEAR A PEDESTRIAN USING A WHITE CANE BECAUSE:",
    "options": [
      "He or she is deaf",
      "He or she has a mental disability",
      "He or she is blind",
      "He or she has a walking problem"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: He or she is blind.",
    "id": 65
  },
  {
    "id_in_chapter": 10,
    "category": "laws",
    "question": "WHEN DRIVING NEAR A BLIND PEDESTRIAN WHO IS CARRYING A WHITE CANE OR USING A GUIDE DOG, YOU SHOULD:",
    "options": [
      "Slow down and be prepared to stop",
      "Take the right-of-way",
      "Proceed normally",
      "Drive away quickly"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down and be prepared to stop.",
    "id": 66
  },
  {
    "id_in_chapter": 11,
    "category": "laws",
    "question": "WHO MUST YIELD WHEN A DRIVER IS TURNING AND A PEDESTRIAN IS CROSSING WITHOUT A TRAFFIC LIGHT?",
    "options": [
      "Whoever started last",
      "The driver",
      "Whoever is slower",
      "The pedestrian"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The driver.",
    "id": 67
  },
  {
    "id_in_chapter": 12,
    "category": "laws",
    "question": "AN ORANGE TRIANGLE ON THE BACK OF A VEHICLE INDICATES THAT VEHICLE:",
    "options": [
      "Carries radioactive materials",
      "Takes wide turns",
      "Travels at slower speeds than normal traffic",
      "Makes frequent stops"
    ],
    "correctAnswer": 2,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 68
  },
  {
    "id_in_chapter": 13,
    "category": "laws",
    "question": "AT NIGHT, IT IS HARDEST TO SEE:",
    "options": [
      "Road signs",
      "Pedestrians",
      "Other motorists",
      "Street lights"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Pedestrians.",
    "id": 69
  },
  {
    "id_in_chapter": 14,
    "category": "laws",
    "question": "WHEN A TRUCK DRIVER BEHIND YOU WANTS TO PASS YOUR VEHICLE, YOUR SPEED SHOULD:",
    "options": [
      "Remain steady or decrease",
      "Change lanes",
      "Change",
      "Increase"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Remain steady or decrease.",
    "id": 70
  },
  {
    "id_in_chapter": 15,
    "category": "laws",
    "question": "WHEN SHARING THE ROAD WITH A TRUCK, IT IS IMPORTANT TO REMEMBER THAT, IN GENERAL, TRUCKS:",
    "options": [
      "Take longer distances than cars to stop",
      "Require less time to pass on a downgrade than cars",
      "Require less turning radius than cars",
      "Require less time to pass on an incline than cars"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Take longer distances than cars to stop.",
    "id": 71
  },
  {
    "id_in_chapter": 16,
    "category": "laws",
    "question": "IF YOU STOP AT A RAILROAD CROSSING WITH MORE THAN ONE TRACK:",
    "options": [
      "Wait until you have a clear view of both tracks",
      "Stop on the railroad track and watch for another train",
      "Go through as soon as the train passes",
      "Go through when one of the tracks is free --- Page 3 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Wait until you have a clear view of both tracks.",
    "id": 72
  },
  {
    "id_in_chapter": 17,
    "category": "laws",
    "question": "IF YOU ARE FOLLOWING A TRUCK THAT SWINGS LEFT BEFORE MAKING A RIGHT TURN AT AN INTERSECTION, YOU SHOULD REMEMBER THAT IT IS VERY DANGEROUS TO:",
    "options": [
      "Try to squeeze between the truck and curb to make a right turn",
      "Apply your brakes until the truck has completed the turn",
      "Violate the \u201c4 \u2013 second\u201d following distance rule",
      "Honk your horn at the truck driver"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Try to squeeze between the truck and curb to make a right turn.",
    "id": 73
  },
  {
    "id_in_chapter": 18,
    "category": "laws",
    "question": "THE ONLY TIME YOU DO NOT HAVE TO STOP FOR A SCHOOL BUS WHOSE RED LIGHTS ARE FLASHING AND STOP ARM IS EXTENDED IS WHEN YOU:",
    "options": [
      "Are driving on the opposite side of a divided highway",
      "Are behind the bus",
      "See no children present",
      "Can safely pass on the left"
    ],
    "correctAnswer": 0,
    "explanation": "In PA, you must stop at least 10 feet away from a stopped school bus with red lights flashing and stop arm extended. The only exception is if you are driving on the opposite side of a divided highway split by a physical barrier.",
    "id": 74
  },
  {
    "id_in_chapter": 19,
    "category": "laws",
    "question": "WHEN A SCHOOL BUS HAS ITS LIGHTS FLASHING AND ITS STOP ARM EXTENDED, YOU MUST:",
    "options": [
      "Stop at least 10 feet away from the bus",
      "Pass if children have exited the bus",
      "Stop if the bus is on the opposite side of a barrier",
      "Drive slowly by the bus"
    ],
    "correctAnswer": 0,
    "explanation": "In PA, you must stop at least 10 feet away from a stopped school bus with red lights flashing and stop arm extended. The only exception is if you are driving on the opposite side of a divided highway split by a physical barrier.",
    "id": 75
  },
  {
    "id_in_chapter": 20,
    "category": "laws",
    "question": "AFTER A TRAIN HAS PASSED, YOU SHOULD:",
    "options": [
      "Check again for approaching trains and proceed with caution",
      "Wait for a green light",
      "Proceed across the tracks",
      "Blow horn and proceed"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Check again for approaching trains and proceed with caution.",
    "id": 76
  },
  {
    "id_in_chapter": 21,
    "category": "laws",
    "question": "IF YOU NEED TO SLOW DOWN OR STOP WHEN OTHER DRIVERS MAY NOT EXPECT IT, YOU SHOULD:",
    "options": [
      "Quickly tap your brake pedal a few times",
      "Use your emergency brake",
      "Look over your shoulder for traffic in your blind spot",
      "Get ready to blow your horn"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Quickly tap your brake pedal a few times.",
    "id": 77
  },
  {
    "id_in_chapter": 22,
    "category": "laws",
    "question": "WHEN YOU ARE PLANNING TO MAKE A TURN, YOU SHOULD ACTIVATE YOUR TURN SIGNALS:",
    "options": [
      "Only if there are other drivers following you",
      "Just as the front of your car reaches the intersection",
      "3 to 4 seconds before you reach the intersection",
      "2 car lengths before reaching the intersection"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 3 to 4 seconds before you reach the intersection.",
    "id": 78
  },
  {
    "id_in_chapter": 23,
    "category": "laws",
    "question": "BEFORE PASSING ANOTHER VEHICLE YOU SHOULD:",
    "options": [
      "Flash your headlights to alert the driver",
      "Turn on your four-way flashers to warn the driver",
      "Give the proper turn signal to show you are changing lanes",
      "Sound your horn to get the drivers attention"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Give the proper turn signal to show you are changing lanes.",
    "id": 79
  },
  {
    "id_in_chapter": 24,
    "category": "laws",
    "question": "YOUR BLIND SPOT IS THE AREA OF THE ROAD:",
    "options": [
      "You cannot see without moving your head",
      "Directly behind your vehicle",
      "You see in your rearview mirror",
      "You see in your side mirror --- Page 4 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: You cannot see without moving your head.",
    "id": 80
  },
  {
    "id_in_chapter": 25,
    "category": "laws",
    "question": "BEFORE PASSING ANOTHER VEHICLE, YOU SHOULD SIGNAL:",
    "options": [
      "Just before changing lanes",
      "At any time",
      "After changing lanes",
      "Early enough so others know your plans"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Early enough so others know your plans.",
    "id": 81
  },
  {
    "id_in_chapter": 26,
    "category": "laws",
    "question": "BEFORE CHANGING LANES ON A MULTI-LANE HIGHWAY YOU SHOULD:",
    "options": [
      "Sound your horn",
      "Turn on your headlights",
      "Reduce your speed",
      "Check your mirrors and blind spots"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Check your mirrors and blind spots.",
    "id": 82
  },
  {
    "id_in_chapter": 27,
    "category": "laws",
    "question": "WHEN YOU PARK ON THE ROADWAY, YOU SHOULD:",
    "options": [
      "Use your four-way flashers",
      "Park at an angle",
      "Keep your turn signal on",
      "Turn your lights on"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Use your four-way flashers.",
    "id": 83
  },
  {
    "id_in_chapter": 28,
    "category": "laws",
    "question": "BEFORE BACKING UP, YOU SHOULD:",
    "options": [
      "Rely on your mirrors to see if it is clear to proceed",
      "Flash your lights",
      "Open your door to see if it is clear to proceed",
      "Turn your head and look through the rear window"
    ],
    "correctAnswer": 3,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 84
  },
  {
    "id_in_chapter": 29,
    "category": "laws",
    "question": "TO HELP AVOID CRASHES, YOU SHOULD:",
    "options": [
      "Communicate with other drivers on the road",
      "Ignore other drivers on the road",
      "Drive on side streets and back roads",
      "Avoid driving during rush hour"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Communicate with other drivers on the road.",
    "id": 85
  },
  {
    "id_in_chapter": 30,
    "category": "laws",
    "question": "THE DRIVER IS:",
    "options": [
      "Slowing or stopping",
      "Turning left",
      "Turning right",
      "Opening his/her door"
    ],
    "correctAnswer": 0,
    "explanation": "An arm extended straight out of the window and bent downward at the elbow indicates the driver is slowing down or stopping.",
    "svg": "<svg viewBox=\"0 0 100 100\" class=\"sign-svg\">\n          <rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"8\" fill=\"#1e293b\"/>\n          <path d=\"M 30 50 L 55 50 L 55 75\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n          <circle cx=\"55\" cy=\"40\" r=\"6\" fill=\"#f8fafc\"/>\n        </svg>",
    "id": 86
  },
  {
    "id_in_chapter": 31,
    "category": "laws",
    "question": "IF YOUR TURN SIGNALS FAIL, YOU SHOULD USE _____ TO INDICATE YOU ARE TURNING.",
    "options": [
      "Your horn",
      "Your headlights",
      "Hand signals",
      "Your emergency flashers"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Hand signals.",
    "id": 87
  },
  {
    "id_in_chapter": 32,
    "category": "laws",
    "question": "WHEN TRAVELING BELOW 40 MILES PER HOUR ON A LIMITED ACCESS HIGHWAY, YOU SHOULD:",
    "options": [
      "Drive on the shoulder",
      "Use your high beams",
      "Sound your horn to warn others",
      "Use your four-way flashers"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Use your four-way flashers.",
    "id": 88
  },
  {
    "id_in_chapter": 33,
    "category": "laws",
    "question": "YOU SHOULD HONK YOUR HORN WHEN YOU:",
    "options": [
      "Are travelling through an intersection",
      "Are passing a bicyclist",
      "See a child who is about to run into the street",
      "Are parallel parking --- Page 5 ---"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: See a child who is about to run into the street.",
    "id": 89
  },
  {
    "id_in_chapter": 34,
    "category": "laws",
    "question": "YOU MUST USE YOUR HEADLIGHTS WHEN OTHER VEHICLES ARE NOT VISIBLE FROM _____ FEET AWAY.",
    "options": [
      "1000",
      "1500",
      "1800",
      "1200"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 1000.",
    "id": 90
  },
  {
    "id_in_chapter": 35,
    "category": "laws",
    "question": "IF A VEHICLE USING HIGH BEAMS COMES TOWARD YOU, YOU SHOULD:",
    "options": [
      "Turn on your high beams",
      "Turn off your headlights",
      "Sound your horn",
      "Flash your high beams"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Flash your high beams.",
    "id": 91
  },
  {
    "id_in_chapter": 36,
    "category": "laws",
    "question": "IF A VEHICLE USING HIGH BEAMS COMES TOWARD YOU, YOU SHOULD LOOK TOWARDS _____ OF THE ROAD.",
    "options": [
      "Either side",
      "The center",
      "The right side",
      "The left side"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The right side.",
    "id": 92
  },
  {
    "id_in_chapter": 37,
    "category": "laws",
    "question": "YOU MAY HONK YOUR HORN WHEN YOU:",
    "options": [
      "Have to stop quickly",
      "Are passing another car",
      "Have lost control of your car",
      "Are passing a bicyclist"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Have lost control of your car.",
    "id": 93
  },
  {
    "id_in_chapter": 38,
    "category": "laws",
    "question": "YOUR BRAKE LIGHTS TELL OTHER DRIVERS THAT YOU:",
    "options": [
      "Are making a turn",
      "Have your emergency brake on",
      "Are changing lanes",
      "Are slowing down or stopping"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Are slowing down or stopping.",
    "id": 94
  },
  {
    "id_in_chapter": 39,
    "category": "laws",
    "question": "BEFORE TURNING, YOU SHOULD:",
    "options": [
      "Use your signal",
      "Turn the wheel",
      "Increase your speed",
      "Change lanes"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Use your signal.",
    "id": 95
  },
  {
    "id_in_chapter": 40,
    "category": "laws",
    "question": "THE DRIVER IS:",
    "options": [
      "Turning left",
      "Slowing",
      "Stopping",
      "Turning right"
    ],
    "correctAnswer": 3,
    "explanation": "An arm extended straight out of the window and bent upward at the elbow indicates a right turn.",
    "svg": "<svg viewBox=\"0 0 100 100\" class=\"sign-svg\">\n          <rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"8\" fill=\"#1e293b\"/>\n          <path d=\"M 30 50 L 55 50 L 55 25\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n          <circle cx=\"55\" cy=\"60\" r=\"6\" fill=\"#f8fafc\"/>\n        </svg>",
    "id": 96
  },
  {
    "id_in_chapter": 41,
    "category": "laws",
    "question": "THE DRIVER IS:",
    "options": [
      "Turning left",
      "Stopping",
      "Slowing",
      "Turning right"
    ],
    "correctAnswer": 0,
    "explanation": "An arm extended straight out of the window indicates a left turn.",
    "svg": "<svg viewBox=\"0 0 100 100\" class=\"sign-svg\">\n          <rect x=\"5\" y=\"5\" width=\"90\" height=\"90\" rx=\"8\" fill=\"#1e293b\"/>\n          <path d=\"M 30 50 L 70 50\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n          <circle cx=\"20\" cy=\"50\" r=\"6\" fill=\"#f8fafc\"/>\n        </svg>",
    "id": 97
  },
  {
    "id_in_chapter": 42,
    "category": "laws",
    "question": "IF ANOTHER CAR IS IN DANGER OF HITTING YOU, YOU SHOULD:",
    "options": [
      "Sound your horn",
      "Wave your arms",
      "Use your emergency lights",
      "Flash your headlights --- Page 6 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Sound your horn.",
    "id": 98
  },
  {
    "id_in_chapter": 43,
    "category": "laws",
    "question": "IF YOU BEGIN TO FEEL TIRED WHILE DRIVING, THE BEST THING TO DO IS:",
    "options": [
      "Get some coffee",
      "Open your window",
      "Stop driving",
      "Turn on the radio"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Stop driving.",
    "id": 99
  },
  {
    "id_in_chapter": 44,
    "category": "laws",
    "question": "THE EFFECT THAT LACK OF SLEEP HAS ON YOUR SAFE DRIVING ABILITY IS THE SAME AS:",
    "options": [
      "The effect that alcohol has",
      "The effect that amphetamines have",
      "The effect that anger has",
      "The effect that driving with teenagers has"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The effect that alcohol has.",
    "id": 100
  },
  {
    "id_in_chapter": 45,
    "category": "laws",
    "question": "TEENAGERS SHOULD TRY TO GET AT LEAST ___ OF SLEEP EACH NIGHT TO AVOID THE RISK OF DROWSY DRIVING CRASHES.",
    "options": [
      "7 hours",
      "6 hours",
      "8 hours",
      "9 hours"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 8 hours.",
    "id": 101
  },
  {
    "id_in_chapter": 46,
    "category": "laws",
    "question": "IF ANOTHER DRIVER CUTS YOU OFF IN TRAFFIC, YOU SHOULD:",
    "options": [
      "Pull next to the driver and yell at him or her",
      "Ignore the other driver",
      "Flash your high beams at the driver",
      "Get back at the other driver by cutting him or her off"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Ignore the other driver.",
    "id": 102
  },
  {
    "id_in_chapter": 47,
    "category": "laws",
    "question": "IF SOMEONE IS DRIVING AGGRESSIVELY BEHIND YOU, YOU SHOULD:",
    "options": [
      "Try to get out of the aggressive driver\u2019s way",
      "Stare at the driver as he or she is passing you",
      "Speed up as he or she is passing you",
      "Block the passing lane"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Try to get out of the aggressive driver\u2019s way.",
    "id": 103
  },
  {
    "id_in_chapter": 48,
    "category": "laws",
    "question": "FOR AN AVERAGE PERSON, HOW MANY MINUTES DOES THE BODY NEED TO PROCESS THE ALCOHOL IN ONE DRINK?",
    "options": [
      "15",
      "60",
      "90",
      "30"
    ],
    "correctAnswer": 1,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 104
  },
  {
    "id_in_chapter": 49,
    "category": "laws",
    "question": "__________ LIMIT(S) YOUR CONCENTRATION, PERCEPTION, JUDGMENT, AND MEMORY.",
    "options": [
      "Only a blood alcohol level greater than the legal limit",
      "Alcohol does not",
      "Even the smallest amount of alcohol",
      "Only a blood alcohol level greater than .05"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Even the smallest amount of alcohol.",
    "id": 105
  },
  {
    "id_in_chapter": 50,
    "category": "laws",
    "question": "TAKING DRUGS ALONG WITH ALCOHOL:",
    "options": [
      "Increases the risk of causing a crash",
      "Is no more dangerous than alcohol by itself",
      "Lessens the effect of alcohol on your ability to drive",
      "Has no effect on your general driving ability"
    ],
    "correctAnswer": 0,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 106
  },
  {
    "id_in_chapter": 51,
    "category": "laws",
    "question": "AS ALCOHOL BUILDS UP IN YOUR BLOOD, IT:",
    "options": [
      "Slows down your reactions",
      "Makes you feel less confident",
      "Begins to metabolize itself more quickly",
      "Decreases your driving errors --- Page 7 ---"
    ],
    "correctAnswer": 0,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 107
  },
  {
    "id_in_chapter": 52,
    "category": "laws",
    "question": "IF YOUR BLOOD ALCOHOL LEVEL IS .04, YOU:",
    "options": [
      "Are 2 \u2013 7 times more likely to have a crash than a person who has not consumed any",
      "Are above the legal blood alcohol limit but fine to drive",
      "Can be very sure that you will drive safely",
      "Should drink plenty of coffee before getting behind the wheel of your car"
    ],
    "correctAnswer": 0,
    "explanation": "Alcohol impairs concentration, perception, and reaction time. Pennsylvania laws strictly penalize driving under the influence (DUI).",
    "id": 108
  },
  {
    "id_in_chapter": 53,
    "category": "laws",
    "question": "WHEN YOU HEAR A FIRE ENGINE SIREN, YOU MUST:",
    "options": [
      "Slow down until it passes you",
      "Drive with your flashers on",
      "Pull over to the side of the road and stop",
      "Speed up and take the nearest exit"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Pull over to the side of the road and stop.",
    "id": 109
  },
  {
    "id_in_chapter": 54,
    "category": "laws",
    "question": "IF YOU HAVE A TIRE BLOWOUT, YOU SHOULD:",
    "options": [
      "Allow the steering wheel to move freely",
      "Let the car slow to a stop",
      "Continue driving until you reach a garage",
      "Brake hard to stop the car immediately"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Let the car slow to a stop.",
    "id": 110
  },
  {
    "id_in_chapter": 55,
    "category": "laws",
    "question": "IF YOUR CAR BREAKS DOWN ON A HIGHWAY, YOU SHOULD:",
    "options": [
      "Sit in your car and wait for help",
      "Use your four-way flashers to warn other drivers",
      "Sound your horn at passing motorists",
      "Flash your headlights at oncoming traffic"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Use your four-way flashers to warn other drivers.",
    "id": 111
  },
  {
    "id_in_chapter": 56,
    "category": "laws",
    "question": "WHEN YOU SEE AN EMERGENCY VEHICLE WITH FLASHING LIGHTS, YOU MUST:",
    "options": [
      "Slow down and keep moving in your lane",
      "Keep driving in your lane",
      "Pull to the curb and stop",
      "Stop exactly where you are"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Pull to the curb and stop.",
    "id": 112
  },
  {
    "id_in_chapter": 57,
    "category": "laws",
    "question": "WHEN DRIVING ON A ONE WAY STREET AND AN EMERGENCY VEHICLE WITH FLASHING LIGHTS IS BEHIND YOUR CAR, YOU:",
    "options": [
      "Drive with your flashers on",
      "Drive toward the nearest road side and stop",
      "Speed up and take the nearest exit",
      "Slow down until the vehicle passes you"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Drive toward the nearest road side and stop.",
    "id": 113
  },
  {
    "id_in_chapter": 58,
    "category": "laws",
    "question": "AFTER AN EMERGENCY VEHICLE PASSES YOU WITH ITS SIREN ON, YOU MUST:",
    "options": [
      "Drive closely to the police car",
      "Drive as fast as the police car",
      "Avoid driving closer than 500 feet behind the emergency vehicle",
      "Drive near the curb very slowly"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Avoid driving closer than 500 feet behind the emergency vehicle.",
    "id": 114
  },
  {
    "id_in_chapter": 59,
    "category": "laws",
    "question": "CRASHES IN WORK ZONES ARE MOST COMMONLY THE RESULT OF:",
    "options": [
      "Tire blow-outs",
      "Hydroplaning because of water sprayed on the roadway",
      "Loss of steering control after driving over wet paint",
      "Carelessness and speeding"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Carelessness and speeding.",
    "id": 115
  },
  {
    "id_in_chapter": 60,
    "category": "laws",
    "question": "WHEN DRIVING THROUGH A WORK ZONE, IT IS A GOOD SAFETY PRACTICE TO:",
    "options": [
      "Drive close to the vehicle in front of you to keep traffic flowing freely",
      "Shorten your usual following distance \u2014 by about half",
      "Turn on your cruise control",
      "Lengthen your usual following distance \u2014 by double --- Page 8 ---"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Lengthen your usual following distance \u2014 by double --- Page 8 ---.",
    "id": 116
  },
  {
    "id_in_chapter": 61,
    "category": "laws",
    "question": "ON TWO-LANE, TWO-WAY STREETS OR HIGHWAYS, YOU SHOULD START LEFT TURNS:",
    "options": [
      "Close to the center line",
      "Close to the outside line",
      "In the center of the lane",
      "Anywhere in the lane"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Close to the center line.",
    "id": 117
  },
  {
    "id_in_chapter": 62,
    "category": "laws",
    "question": "TO TURN LEFT ON MULTI-LANE STREETS AND HIGHWAYS, YOU SHOULD START FROM:",
    "options": [
      "The middle of the intersection",
      "The right lane",
      "The left lane",
      "Any lane"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The left lane.",
    "id": 118
  },
  {
    "id_in_chapter": 63,
    "category": "laws",
    "question": "ON A TWO-LANE ROAD, YOU MAY PASS ANOTHER VEHICLE ON THE RIGHT WHEN:",
    "options": [
      "Driving on a single lane entrance ramp",
      "The driver you are passing is travelling slower than the posted speed limit",
      "Never",
      "The driver you are passing is making a left turn"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The driver you are passing is making a left turn.",
    "id": 119
  },
  {
    "id_in_chapter": 64,
    "category": "laws",
    "question": "TO PASS A SLOWER-MOVING VEHICLE ON A TWO-LANE ROAD YOU MUST:",
    "options": [
      "Not cross the center line",
      "Flash your lights to oncoming traffic",
      "Use the shoulder",
      "Use that lane that belongs to oncoming traffic"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Use that lane that belongs to oncoming traffic.",
    "id": 120
  },
  {
    "id_in_chapter": 65,
    "category": "laws",
    "question": "THESE PAVEMENT MARKINGS TELL YOU THAT AT THE INTERSECTION AHEAD:",
    "options": [
      "Center lane traffic may go straight or turn left",
      "You can only turn right from the center lane",
      "The center lane mergers into one lane",
      "Center lane traffic must turn left"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Center lane traffic may go straight or turn left.",
    "id": 121
  },
  {
    "id_in_chapter": 66,
    "category": "laws",
    "question": "THE MOST IMPORTANT THING TO REMEMBER ABOUT SPEED MANAGEMENT AND CURVES IS TO:",
    "options": [
      "Drive at the posted speed limit as you enter the curve, then slow down at the sharpest part of the curve",
      "Slow down before you enter the curve",
      "Accelerate gently before you enter the curve",
      "Drive at the posted speed limit of the roadway, before, throughout, and after the curve"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Slow down before you enter the curve.",
    "id": 122
  },
  {
    "id_in_chapter": 67,
    "category": "laws",
    "question": "DRIVERS ENTERING A ROUNDABOUT OR TRAFFIC CIRCLE:",
    "options": [
      "Must stop before entering",
      "Must yield to drivers in the roundabout or traffic circle",
      "Have the right of way if they arrive first",
      "Have the right of way if there are two lanes"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Must yield to drivers in the roundabout or traffic circle.",
    "id": 123
  },
  {
    "id_in_chapter": 68,
    "category": "laws",
    "question": "THE LAW GIVES _______ THE RIGHT OF WAY AT INTERSECTIONS.",
    "options": [
      "No one",
      "Drivers turning left",
      "Drivers going straight",
      "Drivers turning right"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: No one.",
    "id": 124
  },
  {
    "id_in_chapter": 69,
    "category": "laws",
    "question": "AT AN INTERSECTION WITH A STOP SIGN, YOU SHOULD STOP AND:",
    "options": [
      "Check your rearview mirror for cars tailgating",
      "Go when the vehicle ahead of you goes",
      "Look right first, then left, then right again",
      "Look left first, then right, then left again --- Page 9 ---"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Look left first, then right, then left again --- Page 9 ---.",
    "id": 125
  },
  {
    "id_in_chapter": 70,
    "category": "laws",
    "question": "WHEN ENTERING A HIGHWAY FROM AN ENTRANCE RAMP, YOU SHOULD GENERALLY:",
    "options": [
      "Enter above the speed of traffic to get ahead",
      "Enter slowly to avoid other vehicles",
      "Stop first, then slowly enter traffic",
      "Accelerate to the speed of traffic"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Accelerate to the speed of traffic.",
    "id": 126
  },
  {
    "id_in_chapter": 71,
    "category": "laws",
    "question": "WHEN EXITING A HIGHWAY, YOU SHOULD SLOW DOWN:",
    "options": [
      "On the main road, just before the exit lane",
      "Once you see the toll booth",
      "Once you have moved into the exit lane",
      "When you first see the exit sign"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Once you have moved into the exit lane.",
    "id": 127
  },
  {
    "id_in_chapter": 72,
    "category": "laws",
    "question": "WHEN DRIVING ON A FREEWAY ENTRANCE RAMP, YOU SHOULD LOOK FOR A GAP IN FREEWAY TRAFFIC BY:",
    "options": [
      "Looking in the inside rearview mirror only",
      "Looking in the sideview mirror only",
      "Looking in both rearview and sideview mirrors",
      "Looking in your mirrors and turning your head to look over your shoulder"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Looking in your mirrors and turning your head to look over your shoulder.",
    "id": 128
  },
  {
    "id_in_chapter": 73,
    "category": "laws",
    "question": "IF YOU WANT TO GET OFF OF A FREEWAY, BUT YOU MISSED YOUR EXIT, YOU SHOULD:",
    "options": [
      "Go to the next exit, and get off of the freeway there",
      "Make a U-turn through the median",
      "Pull onto the shoulder and back your car to the exit",
      "Flag down a police officer for an escort back to your exit"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Go to the next exit, and get off of the freeway there.",
    "id": 129
  },
  {
    "id_in_chapter": 74,
    "category": "laws",
    "question": "YOU ARE WAITING TO TURN LEFT AT A MULTILANE INTERSECTION, AND OPPOSING TRAFFIC IS BLOCKING YOUR VIEW, YOU SHOULD:",
    "options": [
      "Accelerate rapidly when the first lane you need to cross is clear",
      "Wait until you can see all the lanes you need to cross before going ahead with your turn",
      "Wait for the opposing driver to wave you across the intersection",
      "Edge your car into each lane of opposing traffic as soon as it clears"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Wait until you can see all the lanes you need to cross before going ahead with your turn.",
    "id": 130
  },
  {
    "id_in_chapter": 75,
    "category": "laws",
    "question": "WHEN NO SIGNS, SIGNALS, OR POLICE TELL YOU WHAT TO DO AT AN INTERSECTION, THE LAW STATES THAT:",
    "options": [
      "Drivers on the right must yield to drivers on the left",
      "There are no laws stating who must yield",
      "Drivers going straight must yield to drivers turning left at the intersection",
      "Drivers turning left must yield to drivers going straight through the intersection"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Drivers turning left must yield to drivers going straight through the intersection.",
    "id": 131
  },
  {
    "id_in_chapter": 76,
    "category": "laws",
    "question": "\u201cHIGHWAY HYPNOSIS\u201d IS A DRIVER CONDITION THAT CAN RESULT FROM:",
    "options": [
      "Staring at the roadway for long periods of time",
      "Frequent rest stops",
      "Too much sleep the night before your trip",
      "Short trips on expressways"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Staring at the roadway for long periods of time.",
    "id": 132
  },
  {
    "id_in_chapter": 77,
    "category": "laws",
    "question": "WHEN PASSING ON A MULTI-LANE HIGHWAY:",
    "options": [
      "Be sure the passing lane is clear",
      "Pass only on the right",
      "Watch for oncoming traffic",
      "There is no need to signal --- Page 10 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Be sure the passing lane is clear.",
    "id": 133
  },
  {
    "id_in_chapter": 78,
    "category": "laws",
    "question": "THE \u201cFOUR-SECOND RULE\u201d REFERS TO HOW ONE SHOULD:",
    "options": [
      "Yield to other cars",
      "Turn at stop signs",
      "Follow another car",
      "Cross an intersection"
    ],
    "correctAnswer": 2,
    "explanation": "The four-second following distance rule is recommended to maintain a safe space cushion behind the vehicle in front of you under normal driving conditions.",
    "id": 134
  },
  {
    "id_in_chapter": 79,
    "category": "laws",
    "question": "IT IS BEST TO KEEP A SPACE CUSHION:",
    "options": [
      "Only in back of your vehicle",
      "Only on the left and right side of your vehicle",
      "Only in front of the vehicle",
      "On all sides of the vehicle"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: On all sides of the vehicle.",
    "id": 135
  },
  {
    "id_in_chapter": 80,
    "category": "laws",
    "question": "ALLOWING A SPACE CUSHION IS IMPORTANT BECAUSE IT:",
    "options": [
      "Prevents distractions from other vehicles",
      "Allows you time to react to situations",
      "Keeps traffic flowing at a safe pace",
      "Keeps other drivers alert"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Allows you time to react to situations.",
    "id": 136
  },
  {
    "id_in_chapter": 81,
    "category": "laws",
    "question": "ALLOW A LARGER SPACE CUSHION WHEN STOPPING:",
    "options": [
      "On an up-hill",
      "At an intersection",
      "At a stop sign",
      "At a toll plaza"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: On an up-hill.",
    "id": 137
  },
  {
    "id_in_chapter": 82,
    "category": "laws",
    "question": "WHEN MAKING A TURN, YOU MUST _____ YOUR SPEED.",
    "options": [
      "Increase",
      "Maintain",
      "Vary",
      "Reduce"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Reduce.",
    "id": 138
  },
  {
    "id_in_chapter": 83,
    "category": "laws",
    "question": "WHEN DRIVING IN TRAFFIC, IT IS SAFEST TO:",
    "options": [
      "Fluctuate your speed to keep alert",
      "Drive faster than the flow of traffic",
      "Drive slower than the flow of traffic",
      "Drive with the flow of traffic"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Drive with the flow of traffic.",
    "id": 139
  },
  {
    "id_in_chapter": 84,
    "category": "laws",
    "question": "THE MAXIMUM SPEED LIMIT IN THIS STATE IS ____ MILES PER HOUR .",
    "options": [
      "55",
      "50",
      "60",
      "65"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 65.",
    "id": 140
  },
  {
    "id_in_chapter": 85,
    "category": "laws",
    "question": "DRIVE BELOW THE POSTED SPEED LIMIT WHEN:",
    "options": [
      "Anything makes conditions less than perfect",
      "Others drive below the speed limit",
      "Entering a highway where there are other cars",
      "You are on a four lane road"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Anything makes conditions less than perfect.",
    "id": 141
  },
  {
    "id_in_chapter": 86,
    "category": "laws",
    "question": "THE AMOUNT OF SPACE YOU NEED TO CROSS TRAFFIC DEPENDS ON THE:",
    "options": [
      "Road and weather conditions and oncoming traffic",
      "Presence of a stop sign",
      "Use of your turn signals",
      "Cars behind you --- Page 11 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Road and weather conditions and oncoming traffic.",
    "id": 142
  },
  {
    "id_in_chapter": 87,
    "category": "laws",
    "question": "YOUR ABILITY TO STOP IS AFFECTED BY:",
    "options": [
      "Signal lights",
      "Other cars on the road",
      "The time of day",
      "The condition of the road"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The condition of the road.",
    "id": 143
  },
  {
    "id_in_chapter": 88,
    "category": "laws",
    "question": "WHICH OF THE FOLLOWING IS TRUE ABOUT THE SPEED AT WHICH YOU TRAVEL?",
    "options": [
      "The safe speed to drive depends on many conditions",
      "Driving slowly is always safer",
      "The speed limit is always a safe speed",
      "Accelerating is always dangerous"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: The safe speed to drive depends on many conditions.",
    "id": 144
  },
  {
    "id_in_chapter": 89,
    "category": "laws",
    "question": "TO PREPARE FOR ANYTHING COMING UP IN THE ROAD AHEAD, YOU SHOULD:",
    "options": [
      "Continually scan the entire road and roadsides",
      "Stare straight ahead at all times",
      "Drive with your left foot resting lightly on the brake pedal",
      "Maintain focus toward the middle of the road"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Continually scan the entire road and roadsides.",
    "id": 145
  },
  {
    "id_in_chapter": 90,
    "category": "laws",
    "question": "AT HIGHWAY SPEEDS, ON A DRY ROAD, A SAFE FOLLOWING DISTANCE IS AT LEAST:",
    "options": [
      "3 seconds of following distance from the car ahead of you",
      "2 seconds of following distance from the car ahead of you",
      "4 seconds of following distance from the car ahead of you",
      "2 car lengths of following distance from the car ahead of you"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 4 seconds of following distance from the car ahead of you.",
    "id": 146
  },
  {
    "id_in_chapter": 91,
    "category": "laws",
    "question": "WHAT CAN YOU DO TO AVOID THE NEED TO MAKE EMERGENCY (OR \u201cPANIC\u201d) STOPS WHILE DRIVING IN TRAFFIC?",
    "options": [
      "Honk your horn to make others aware of your presence",
      "Look ahead and maintain a safe following distance",
      "Drive in the right lane only",
      "Drive slower than the flow of traffic"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Look ahead and maintain a safe following distance.",
    "id": 147
  },
  {
    "id_in_chapter": 92,
    "category": "laws",
    "question": "WHEN FACED WITH ONE ONCOMING CAR TO THE LEFT AND A BICYCLIST TO THE RIGHT, YOU SHOULD:",
    "options": [
      "Pull onto the shoulder",
      "Split the difference",
      "Let the car pass and then pass the bike",
      "Pass the bike quickly"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Let the car pass and then pass the bike.",
    "id": 148
  },
  {
    "id_in_chapter": 93,
    "category": "laws",
    "question": "IF AN ONCOMING DRIVER IS HEADING TOWARD YOU IN YOUR LANE, YOU SHOULD:",
    "options": [
      "Steer right, blow your horn, and accelerate",
      "Steer left, blow your horn, and brake",
      "Steer right, blow your horn, and brake",
      "Stay in the center of your lane, blow your horn, and brake"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Steer right, blow your horn, and brake.",
    "id": 149
  },
  {
    "id_in_chapter": 94,
    "category": "laws",
    "question": "IF THE REAR OF YOUR VEHICLE STARTS TO SKID LEFT, YOU SHOULD:",
    "options": [
      "Steer left",
      "Hit your brakes",
      "Accelerate",
      "Steer right --- Page 12 ---"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Steer left.",
    "id": 150
  },
  {
    "id_in_chapter": 95,
    "category": "laws",
    "question": "THE MOST EFFECTIVE THING YOU CAN DO TO REDUCE YOUR RISK OF GETTING INJURED OR KILLED IN A TRAFFIC CRASH IS:",
    "options": [
      "Wear your seat belt",
      "Limit your driving to week days",
      "Stay in the right lane on multi-lane highways",
      "Limit your driving to times between 3:00 p.m. and 6:00 p.m."
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Wear your seat belt.",
    "id": 151
  },
  {
    "id_in_chapter": 96,
    "category": "laws",
    "question": "WHEN DRIVING ON SLICK ROADS, YOU SHOULD:",
    "options": [
      "Take turns more slowly",
      "Change lanes quickly",
      "Accelerate quickly",
      "Brake hard"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Take turns more slowly.",
    "id": 152
  },
  {
    "id_in_chapter": 97,
    "category": "laws",
    "question": "WHICH OF THE FOLLOWING IS TRUE ABOUT DRIVING ON A WET ROADWAY?",
    "options": [
      "As you drive faster, your tires become less effective",
      "Water does not affect cars with good tires",
      "Deeper water is less dangerous",
      "As you decrease your speed, the roadway becomes more slippery"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: As you drive faster, your tires become less effective.",
    "id": 153
  },
  {
    "id_in_chapter": 98,
    "category": "laws",
    "question": "WHEN DRIVING ON SLIPPERY ROADS, YOU SHOULD:",
    "options": [
      "Use alternate routes",
      "Drive as you would on dry roads",
      "Increase your following distance",
      "Avoid crossing bridges or intersections"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Increase your following distance.",
    "id": 154
  },
  {
    "id_in_chapter": 99,
    "category": "laws",
    "question": "WHEN DRIVING ON WET ROADS, YOU SHOULD:",
    "options": [
      "Drive the speed limit",
      "Drive slightly faster than the speed limit",
      "Drive 5 to 10 miles below the speed limit",
      "Stay close to the vehicle ahead"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Drive 5 to 10 miles below the speed limit.",
    "id": 155
  },
  {
    "id_in_chapter": 100,
    "category": "laws",
    "question": "WHEN DRIVING ON WET ROADS, YOU SHOULD:",
    "options": [
      "Increase following distance to 5 or 6 seconds",
      "Decrease following distance to 2 seconds",
      "Not be concerned about following distance",
      "Maintain the 4-second following distance rule"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Increase following distance to 5 or 6 seconds.",
    "id": 156
  },
  {
    "id_in_chapter": 101,
    "category": "laws",
    "question": "ROADS FREEZE MORE QUICKLY WHEN THEY ARE:",
    "options": [
      "Flat",
      "Curvy",
      "In the sun",
      "Shaded"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Shaded.",
    "id": 157
  },
  {
    "id_in_chapter": 102,
    "category": "laws",
    "question": "ROADS BECOME VERY SLIPPERY:",
    "options": [
      "When it has been raining for an hour or more",
      "The day after it rains",
      "For the first 10 to 15 minutes of a rain storm",
      "Right after the rain has stopped"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: For the first 10 to 15 minutes of a rain storm.",
    "id": 158
  },
  {
    "id_in_chapter": 103,
    "category": "laws",
    "question": "HYDROPLANING IS USUALLY CAUSED BY:",
    "options": [
      "Excessive stops",
      "Sudden stops",
      "Sudden turns",
      "Excessive speed --- Page 13 ---"
    ],
    "correctAnswer": 3,
    "explanation": "Hydroplaning occurs when tires lose contact with a wet road and slide on a film of water. It is caused by excessive speed on wet roads. Slow down to prevent it.",
    "id": 159
  },
  {
    "id_in_chapter": 104,
    "category": "laws",
    "question": "HYDROPLANING CAN BE HELPED BY DRIVING:",
    "options": [
      "Through shallow water",
      "Faster",
      "Slower",
      "Through deep water"
    ],
    "correctAnswer": 2,
    "explanation": "Hydroplaning occurs when tires lose contact with a wet road and slide on a film of water. It is caused by excessive speed on wet roads. Slow down to prevent it.",
    "id": 160
  },
  {
    "id_in_chapter": 105,
    "category": "laws",
    "question": "WHEN DRIVING IN FOG, YOU SHOULD USE YOUR _________.",
    "options": [
      "Low beam headlights",
      "High beam headlights",
      "Parking lights",
      "Hazard flashers"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Low beam headlights.",
    "id": 161
  },
  {
    "id_in_chapter": 106,
    "category": "laws",
    "question": "COMPARED TO DRIVING DURING THE DAY, DRIVING AT NIGHT IS:",
    "options": [
      "Less dangerous",
      "No more of less dangerous",
      "More dangerous",
      "Easier on your eyes"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: More dangerous.",
    "id": 162
  },
  {
    "id_in_chapter": 107,
    "category": "laws",
    "question": "ANYTHING THAT REQUIRES YOU TO _______ COULD CAUSE YOU TO CRASH.",
    "options": [
      "Take your eyes off the road",
      "Take your hands off the wheel",
      "Take your attention away from the driving task",
      "All of the above"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: All of the above.",
    "id": 163
  },
  {
    "id_in_chapter": 108,
    "category": "laws",
    "question": "DISTRACTED DRIVERS ARE AT A GREATER RISK OF A CRASH WHEN THEY ARE USING WHICH OF THE FOLLOWING:",
    "options": [
      "CD player",
      "Radio",
      "Cell phone",
      "All of the above"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: All of the above.",
    "id": 164
  },
  {
    "id_in_chapter": 109,
    "category": "laws",
    "question": "WHEN YOU ARE IN A LINE OF TRAFFIC THAT IS CROSSING A RAILROAD TRACK THAT HAS NO SIGNALS OR GATES:",
    "options": [
      "You have the right of way and do not need to check for trains",
      "You may pass slower drivers crossing the track",
      "You need to make sure there is space to get all the way across the tracks without stopping, before you start to cross",
      "All of the above"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: You need to make sure there is space to get all the way across the tracks without stopping, before you start to cross.",
    "id": 165
  },
  {
    "id_in_chapter": 110,
    "category": "laws",
    "question": "WHEN APPROACHING A STOPPED SCHOOL BUS WITH ITS RED LIGHTS FLASHING AND ITS STOP ARM EXTENDED, YOU MUST:",
    "options": [
      "Stop 5 feet away from the bus",
      "Stop only if you see children are present",
      "Stop and remain stopped until it appears safe to proceed",
      "Stop and remain stopped until the red lights stop flashing and the stop arm has been withdrawn --- Page 14 ---"
    ],
    "correctAnswer": 3,
    "explanation": "In PA, you must stop at least 10 feet away from a stopped school bus with red lights flashing and stop arm extended. The only exception is if you are driving on the opposite side of a divided highway split by a physical barrier.",
    "id": 166
  },
  {
    "id_in_chapter": 1,
    "category": "laws",
    "question": "THE MINIMUM DRINKING AGE IN THIS STATE IS ____ YEARS.",
    "options": [
      "9",
      "20",
      "21",
      "18"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 21.",
    "id": 167
  },
  {
    "id_in_chapter": 2,
    "category": "laws",
    "question": "PEOPLE UNDER 16 YEARS OF AGE WHO USE A FALSE IDENTIFICATION CARD TO BUY ALCOHOL WILL:",
    "options": [
      "Receive a driving suspension that starts on their 16th birthday",
      "Not be able to take the driver\u2019s exam until their 21st birthday",
      "Receive a driving suspension that starts on their 21st birthday",
      "Be sent to an alcohol safety education class"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Receive a driving suspension that starts on their 16th birthday.",
    "id": 168
  },
  {
    "id_in_chapter": 3,
    "category": "laws",
    "question": "IF A PERSON UNDER 21 YEARS OLD CONSUMES ALCOHOL, BUT IS NOT DRIVING A MOTOR VEHICLE, THE PENALTY FOR A FIRST OFFENSE IS:",
    "options": [
      "A 90-day driver license suspension and up to a $500 fine",
      "A 6-month probation",
      "Sentence to a corrections institution",
      "Points on the driving record"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: A 90-day driver license suspension and up to a $500 fine.",
    "id": 169
  },
  {
    "id_in_chapter": 4,
    "category": "laws",
    "question": "PARENTAL CONSENT TO CONDUCT BREATH, BLOOD, AND URINE TESTS IS:",
    "options": [
      "Not required",
      "Required from only one parent",
      "Required for people under 16 years old",
      "Required from both parents"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Not required.",
    "id": 170
  },
  {
    "id_in_chapter": 5,
    "category": "laws",
    "question": "IT IS AGAINST THE LAW FOR ANYONE UNDER THE AGE OF 21 TO ______ ALCOHOL.",
    "options": [
      "Wear clothing advertising",
      "Be in the presence of",
      "Consume",
      "Serve"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Consume.",
    "id": 171
  },
  {
    "id_in_chapter": 6,
    "category": "laws",
    "question": "IT IS AGAINST THE LAW FOR ANYONE UNDER THE AGE OF 21 TO ______ ALCOHOL.",
    "options": [
      "Wear clothing advertising",
      "Possess",
      "Serve",
      "Be in the presence of"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Possess.",
    "id": 172
  },
  {
    "id_in_chapter": 7,
    "category": "laws",
    "question": "IT IS AGAINST THE LAW FOR ANYONE UNDER THE AGE OF 21 TO ______ ALCOHOL.",
    "options": [
      "Serve",
      "Wear clothing advertising",
      "Be in the presence of",
      "Transport"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Transport.",
    "id": 173
  },
  {
    "id_in_chapter": 8,
    "category": "laws",
    "question": "ONE OF THE PENALTIES FOR DRIVING UNDER THE INFLUENCE OF ALCOHOL IS A(N):",
    "options": [
      "5 \u2013 year driver\u2019s license suspension",
      "$100.00 fine",
      "Attendance to Alcohol Highway Safety School",
      "12 \u2013 hour sentence in jail --- Page 2 ---"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Attendance to Alcohol Highway Safety School.",
    "id": 174
  },
  {
    "id_in_chapter": 9,
    "category": "laws",
    "question": "IF YOU ARE ARRESTED FOR DRIVING UNDER THE INFLUENCE OF ALCOHOL AND YOU REFUSE TO TAKE THE BLOOD TEST, YOU WILL RECIEVE\u2008A:",
    "options": [
      "Drug counseling treatment",
      "Sentence of one day in jail",
      "Driver\u2019s License Suspension",
      "$300.00 fine"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Driver\u2019s License Suspension.",
    "id": 175
  },
  {
    "id_in_chapter": 10,
    "category": "laws",
    "question": "IF A POLICE OFFICER REQUIRES YOU TO TAKE A BLOOD, BREATH, OR URINE TEST, YOU:",
    "options": [
      "May choose the test you prefer",
      "Must sign a consent form",
      "May refuse if underage",
      "Must take the test, or your license will be suspended"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Must take the test, or your license will be suspended.",
    "id": 176
  },
  {
    "id_in_chapter": 11,
    "category": "laws",
    "question": "FOR A FIRST CONVICTION FOR DRIVING UNDER THE INFLUENCE AT ANY BLOOD ALCOHOL CONCENTRATION LEVEL, YOU COULD:",
    "options": [
      "Lose your license for up to 5 years",
      "Be required to conduct a public education class on the dangers of drunk driving",
      "Be required to drive with a restricted occupational license",
      "Pay a fine of at least $300"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Pay a fine of at least $300.",
    "id": 177
  },
  {
    "id_in_chapter": 12,
    "category": "laws",
    "question": "IF UNDER 21 YEARS OF AGE YOU ARE CONSIDERED TO BE DRIVING WHILE UNDER THE INFLUENCE IF YOUR BLOOD ALCOH OL LEVEL IS:",
    "options": [
      ".08% or higher",
      ".10% or higher",
      ".05% or higher",
      ".02% or higher"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: .02% or higher.",
    "id": 178
  },
  {
    "id_in_chapter": 13,
    "category": "laws",
    "question": "IF YOU ARE UNDER AGE 21 AND ARE CONVICTED OF DRIVING UNDER THE INFLUENCE OF ALCOHOL, YOU WILL RECEIVE A ____ LICENSE SUSPENSION FOR A FIRST OFFENSE.",
    "options": [
      "60-Day",
      "30-Day",
      "6-Month",
      "1-Year"
    ],
    "correctAnswer": 3,
    "explanation": "According to the PA Driver's Manual, the correct answer is: 1-Year.",
    "id": 179
  },
  {
    "id_in_chapter": 14,
    "category": "laws",
    "question": "IF YOU ARE UNDER AGE 21, AND ARE CONVICTED OF CARRYING A FALSE ID CARD, YOU WILL BE REQUIRED TO PAY A $500 FINE AND YOUR LICENSE WILL BE SUSPENDED FOR 90 DAYS.",
    "options": [
      "Only if your blood alcohol content (BAC) is .02% or higher",
      "Even if you were not driving",
      "Only if you were driving at the time of arrest",
      "Only if your blood alcohol content (BAC) is .02% or higher and you were driving at the time of arrest"
    ],
    "correctAnswer": 1,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Even if you were not driving.",
    "id": 180
  },
  {
    "id_in_chapter": 15,
    "category": "laws",
    "question": "THE ZERO TOLERANCE LAW REDUCED THE BLOOD ALCOHOL CONTENT (BAC) FROM .08% TO ____ FOR DRIVERS UND ER 21 TO BE CHARGED WITH DRIVING UNDER THE INFLUENCE.",
    "options": [
      ".02%",
      ".05%",
      ".07%",
      ".00%"
    ],
    "correctAnswer": 0,
    "explanation": "According to the PA Driver's Manual, the correct answer is: .02%.",
    "id": 181
  },
  {
    "id_in_chapter": 16,
    "category": "laws",
    "question": "IF YOU ARE STOPPED BY A POLICE OFFICER, YOU SHOULD:",
    "options": [
      "Unbuckle your seat belt and lower your window",
      "Get your paperwork ready before the officer reaches your car",
      "Stay in your vehicle with your hands on the steering wheel, and wait for the officer to approach you",
      "Get out of your car and walk toward the patrol car --- Page 3 ---"
    ],
    "correctAnswer": 2,
    "explanation": "According to the PA Driver's Manual, the correct answer is: Stay in your vehicle with your hands on the steering wheel, and wait for the officer to approach you.",
    "id": 182
  }
];

const studySignsData = [
  {
    "name": "Stop",
    "image": "assets/signs/stop.jpg",
    "category": "regulatory",
    "description": "An octagonal (eight-sided) red sign that requires you to come to a complete stop behind the stop line, crosswalk, or intersection."
  },
  {
    "name": "Four Way Stop",
    "image": "assets/signs/four-way-stop.jpg",
    "category": "warning",
    "description": "Indicates a four-way stop intersection where all drivers must stop. Vehicles proceed in the order they arrived, or the vehicle on the right goes first if they arrive at the same time."
  },
  {
    "name": "Stop Except Right Turn",
    "image": "assets/signs/stop-except-right-turn.jpg",
    "category": "warning",
    "description": "Indicates that vehicles turning right do not need to come to a complete stop if the intersection is clear, but must yield to other traffic."
  },
  {
    "name": "Stop Here on Red",
    "image": "assets/signs/stop-here-on-red.jpg",
    "category": "warning",
    "description": "Regulatory sign showing where you must stop your vehicle when facing a red light at an intersection or traffic signal."
  },
  {
    "name": "Wrong Way",
    "image": "assets/signs/wrong-way.jpg",
    "category": "regulatory",
    "description": "Regulatory sign warning that you are traveling in the wrong direction and heading against traffic on a one-way street, highway, or exit ramp."
  },
  {
    "name": "Speed Limit",
    "image": "assets/signs/speed-limit.jpg",
    "category": "regulatory",
    "description": "Shows the maximum legal speed permitted in ideal weather, road, and traffic conditions."
  },
  {
    "name": "Yield",
    "image": "assets/signs/yield.jpg",
    "category": "regulatory",
    "description": "Instructs you to slow down, check for traffic, and give the right-of-way to any vehicles or pedestrians in the intersection before proceeding."
  },
  {
    "name": "Yield to Oncoming Traffic",
    "image": "assets/signs/yield-to-oncoming-traffic.jpg",
    "category": "warning",
    "description": "Instructs drivers on a narrow road or bridge to yield to oncoming traffic before proceeding."
  },
  {
    "name": "Divided Highway",
    "image": "assets/signs/divided-highway.jpg",
    "category": "warning",
    "description": "Warns that you are on or approaching a highway divided by a physical barrier or median."
  },
  {
    "name": "Do Not Enter",
    "image": "assets/signs/do-not-enter.jpg",
    "category": "regulatory",
    "description": "Posted at exit ramps, one-way streets, or crossovers to warn you that entering this roadway is strictly prohibited."
  },
  {
    "name": "Do Not Pass",
    "image": "assets/signs/do-not-pass.jpg",
    "category": "regulatory",
    "description": "Regulatory sign marking the beginning of a zone where passing or overtaking other vehicles is prohibited."
  },
  {
    "name": "Pass With Care",
    "image": "assets/signs/pass-with-care.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that the no-passing zone has ended, and you may pass other vehicles if it is safe to do so."
  },
  {
    "name": "Keep Right",
    "image": "assets/signs/keep-right.jpg",
    "category": "regulatory",
    "description": "Directs you to drive to the right-hand side of an upcoming obstacle, such as a traffic island, median, or barrier."
  },
  {
    "name": "Left Turn Yield on Green",
    "image": "assets/signs/left-turn-yield-on-green.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "No Bicycles",
    "image": "assets/signs/no-bicycles.jpg",
    "category": "regulatory",
    "description": "Indicates that bicycles are prohibited from entering or riding on this roadway."
  },
  {
    "name": "No Left Turn",
    "image": "assets/signs/no-left-turn.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that left turns are prohibited at this intersection."
  },
  {
    "name": "No Left Turn on Red",
    "image": "assets/signs/no-left-turn-on-red.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that you are not allowed to turn left when the traffic signal is red."
  },
  {
    "name": "No Parking",
    "image": "assets/signs/no-parking.jpg",
    "category": "regulatory",
    "description": "Indicates that parking or leaving your vehicle unattended is prohibited in this area."
  },
  {
    "name": "No Pedestrian Crossing",
    "image": "assets/signs/no-pedestrian-crossing.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that pedestrians are not allowed to cross the street at this location."
  },
  {
    "name": "No Right Turn",
    "image": "assets/signs/no-right-turn.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that right turns are prohibited at this intersection."
  },
  {
    "name": "No Trucks",
    "image": "assets/signs/no-trucks.jpg",
    "category": "regulatory",
    "description": "Indicates that heavy trucks or commercial vehicles are prohibited from entering this roadway."
  },
  {
    "name": "No Turn on Red",
    "image": "assets/signs/no-turn-on-red.jpg",
    "category": "regulatory",
    "description": "Instructs drivers that they are not allowed to make any turn (right or left) at this intersection when facing a red light."
  },
  {
    "name": "No Right Turn on Red",
    "image": "assets/signs/no-right-turn-on-red.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that you are not allowed to turn right when the traffic signal is red."
  },
  {
    "name": "No U-turn",
    "image": "assets/signs/no-u-turn.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that making a U-turn (turning around to go in the opposite direction) is prohibited."
  },
  {
    "name": "One Way",
    "image": "assets/signs/one-way.jpg",
    "category": "regulatory",
    "description": "Traffic on this street flows only in the direction of the arrow. Do not drive against it."
  },
  {
    "name": "Opposing Traffic Extended Green",
    "image": "assets/signs/opposing-traffic-extended-green.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Railroad Crossbuck",
    "image": "assets/signs/railroad-crossbuck.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Railroad Crossing Gate",
    "image": "assets/signs/railroad-crossing-gate.jpg",
    "category": "warning",
    "description": "Warns of an active railroad crossing equipped with flashing lights and a gate. Stop immediately when active."
  },
  {
    "name": "Reserved Parking",
    "image": "assets/signs/reserved-parking.jpg",
    "category": "warning",
    "description": "Indicates parking spaces reserved for authorized vehicles or persons with disabilities."
  },
  {
    "name": "Right Turn Signal",
    "image": "assets/signs/right-turn-signal.jpg",
    "category": "warning",
    "description": "Directs traffic in the right-turn lane; obey the arrow signals."
  },
  {
    "name": "Center Turn Lane",
    "image": "assets/signs/center-turn-lane.jpg",
    "category": "regulatory",
    "description": "Marks a shared center lane used by vehicles from both directions for making left turns only."
  },
  {
    "name": "Lane Use Control Sign",
    "image": "assets/signs/lane-use-control-sign.jpg",
    "category": "regulatory",
    "description": "Regulatory sign directing which lanes can be used for specific movements (e.g. straight only, turn left only)."
  },
  {
    "name": "Straight or Turn Right",
    "image": "assets/signs/straight-or-turn-right.jpg",
    "category": "regulatory",
    "description": "Indicates that from this lane, you may only proceed straight or turn right."
  },
  {
    "name": "Turn Left Only",
    "image": "assets/signs/turn-left-only.jpg",
    "category": "regulatory",
    "description": "Indicates that from this lane, you must turn left."
  },
  {
    "name": "Turn Left or Right",
    "image": "assets/signs/turn-left-or-right.jpg",
    "category": "regulatory",
    "description": "Indicates that from this lane, you must turn either left or right."
  },
  {
    "name": "Turn Right Only",
    "image": "assets/signs/turn-right-only.jpg",
    "category": "regulatory",
    "description": "Indicates that from this lane, you must turn right."
  },
  {
    "name": "Restricted Lane Ahead",
    "image": "assets/signs/restricted-lane-ahead.jpg",
    "category": "warning",
    "description": "Indicates that a lane is reserved for specific vehicles (HOV, buses, carpools) ahead."
  },
  {
    "name": "Emergency Stopping Only",
    "image": "assets/signs/emergency-stopping-only.jpg",
    "category": "regulatory",
    "description": "Indicates that stopping or parking on the shoulder is allowed only in case of an emergency."
  },
  {
    "name": "No Turns",
    "image": "assets/signs/no-turns.jpg",
    "category": "regulatory",
    "description": "Regulatory sign indicating that both left and right turns are prohibited at this intersection."
  },
  {
    "name": "Minimum Speed Limit",
    "image": "assets/signs/minimum-speed-limit.jpg",
    "category": "regulatory",
    "description": "Regulatory sign showing the slowest speed you can legally drive under normal road conditions."
  },
  {
    "name": "Speed Limit - Maximum &amp; Minimum",
    "image": "assets/signs/speed-limit-maximum-and-minimum.jpg",
    "category": "regulatory",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Speed Limit - Children",
    "image": "assets/signs/speed-limit-children.jpg",
    "category": "regulatory",
    "description": "School zone speed limit sign active when school children are present."
  },
  {
    "name": "Speed Limit Lights Flashing",
    "image": "assets/signs/speed-limit-lights-flashing.jpg",
    "category": "regulatory",
    "description": "School zone speed limit sign active when the warning lights are flashing."
  },
  {
    "name": "Road Closed",
    "image": "assets/signs/road-closed.jpg",
    "category": "regulatory",
    "description": "Regulatory sign warning that the road ahead is closed to all traffic."
  },
  {
    "name": "Slower Traffic Keep Right",
    "image": "assets/signs/slower-traffic-keep-right.jpg",
    "category": "regulatory",
    "description": "Regulatory sign directing slower-moving vehicles to stay in the right lane except to pass."
  },
  {
    "name": "Bump",
    "image": "assets/signs/bump.jpg",
    "category": "warning",
    "description": "Warning sign alerting you to a sudden rise or bump in the road surface. Slow down to maintain control."
  },
  {
    "name": "No Passing Zone",
    "image": "assets/signs/no-passing-zone.jpg",
    "category": "regulatory",
    "description": "A pennant-shaped warning sign on the left side of the road alerting you that passing other vehicles is prohibited."
  },
  {
    "name": "Chevron Signs",
    "image": "assets/signs/chevron-signs.jpg",
    "category": "warning",
    "description": "Warning signs indicating a sharp curve ahead in the direction of the chevrons. Slow down and steer carefully."
  },
  {
    "name": "Advisory Speed",
    "image": "assets/signs/advisory-speed.jpg",
    "category": "warning",
    "description": "Recommended maximum safe speed for an upcoming curve, exit ramp, or hazardous area."
  },
  {
    "name": "Merging Traffic",
    "image": "assets/signs/merging-traffic.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that traffic is entering from the right. Be prepared to adjust speed or change lanes."
  },
  {
    "name": "Added Lane",
    "image": "assets/signs/added-lane.jpg",
    "category": "warning",
    "description": "Warning sign indicating two roadways are joining and a new lane is added. No immediate merging is required."
  },
  {
    "name": "Weave Area",
    "image": "assets/signs/weave-area.jpg",
    "category": "warning",
    "description": "Warns of an upcoming highway segment where entering and exiting traffic must cross paths (weave)."
  },
  {
    "name": "Divided Highway Begins",
    "image": "assets/signs/divided-highway-begins.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that a divided highway begins ahead. Keep to the right of the median barrier."
  },
  {
    "name": "Divided Highway Ends",
    "image": "assets/signs/divided-highway-ends.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that the divided highway ends ahead. Be prepared for two-way traffic."
  },
  {
    "name": "Two Way Traffic Ahead",
    "image": "assets/signs/two-way-traffic-ahead.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that the one-way roadway is ending, and you will enter a two-way street."
  },
  {
    "name": "Lane Ends Ahead",
    "image": "assets/signs/lane-ends-ahead.jpg",
    "category": "warning",
    "description": "Warning sign indicating that one of the lanes is ending. Prepare to merge safely."
  },
  {
    "name": "Slippery When Wet",
    "image": "assets/signs/slippery-when-wet.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that the road surface becomes extremely slippery when wet. Reduce speed."
  },
  {
    "name": "Railroad Crossing Ahead",
    "image": "assets/signs/railroad-crossing-ahead.jpg",
    "category": "warning",
    "description": "Circular yellow warning sign alerting you that a railroad crossing is shortly ahead. Look, listen, and prepare to stop."
  },
  {
    "name": "School Zone",
    "image": "assets/signs/school-zone.jpg",
    "category": "warning",
    "description": "Pentagonal warning sign indicating a school zone is ahead. Slow down and watch for children."
  },
  {
    "name": "School Crossing Ahead",
    "image": "assets/signs/school-crossing-ahead.jpg",
    "category": "warning",
    "description": "Pentagonal warning sign indicating a school crosswalk ahead. Yield to children and crossing guards."
  },
  {
    "name": "Traffic Signal Ahead",
    "image": "assets/signs/traffic-signal-ahead.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that a traffic control signal is shortly ahead. Prepare to slow down."
  },
  {
    "name": "Left Curve",
    "image": "assets/signs/left-curve.jpg",
    "category": "warning",
    "description": "Warning sign indicating the road ahead curves to the left. Adjust your speed."
  },
  {
    "name": "Right Curve",
    "image": "assets/signs/right-curve.jpg",
    "category": "warning",
    "description": "Warning sign indicating the road ahead curves to the right. Adjust your speed."
  },
  {
    "name": "Sharp Left Turn",
    "image": "assets/signs/sharp-left-turn.jpg",
    "category": "warning",
    "description": "Warning sign indicating the road ahead turns sharply to the left. Reduce speed significantly."
  },
  {
    "name": "Sharp Right Turn",
    "image": "assets/signs/sharp-right-turn.jpg",
    "category": "warning",
    "description": "Warning sign indicating the road ahead turns sharply to the right. Reduce speed significantly."
  },
  {
    "name": "Set of Curves (Left-Right)",
    "image": "assets/signs/set-of-curves-left-right.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Set of Curves (Right-Left)",
    "image": "assets/signs/set-of-curves-right-left.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Sharp Turns (Left-Right)",
    "image": "assets/signs/sharp-turns-left-right.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Sharp Turns (Right-Left)",
    "image": "assets/signs/sharp-turns-right-left.jpg",
    "category": "warning",
    "description": "This warning sign alerts drivers to changing road conditions or hazards ahead. Slow down and proceed with caution."
  },
  {
    "name": "Winding Road",
    "image": "assets/signs/winding-road.jpg",
    "category": "warning",
    "description": "Warning sign alerting you to a series of three or more curves ahead. Drive with caution."
  },
  {
    "name": "One Direction Arrow",
    "image": "assets/signs/one-direction-arrow.jpg",
    "category": "warning",
    "description": "Large arrow warning sign indicating a sharp change in direction or a T-intersection curve."
  },
  {
    "name": "Road Entering Curve",
    "image": "assets/signs/road-entering-curve.jpg",
    "category": "warning",
    "description": "Warning sign indicating a side road joins the main road on a curve ahead."
  },
  {
    "name": "Truck Rollover",
    "image": "assets/signs/truck-rollover.jpg",
    "category": "warning",
    "description": "Warning sign alerting truck drivers of a high risk of vehicle rollover on the upcoming curve."
  },
  {
    "name": "Road Narrows",
    "image": "assets/signs/road-narrows.jpg",
    "category": "warning",
    "description": "Warning sign alerting you that the roadway ahead decreases in width."
  }
];
