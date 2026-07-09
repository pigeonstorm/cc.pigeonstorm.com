/* KiteCC spot data — inlined so the site runs on file:// and any host without fetch/CORS.
   Canonical source: data/spots.json (kept identical). Scraped + structured from
   https://kiteboarding.com/where-to-ride.asp (Corpus Christi — kiteboarding + wing/foil lists).
   lat/lon position the marker on the pixel map. seasonTags: May-Sep thermal => spring/summer/fall;
     frontal spots => fall/winter/spring; year-round => all + "year-round".
   windDirections: rideable compass points (wind-rose filter).
   disciplines: "twintip-shallow" | "wing-foil" | "kite-foil".
   images: authentic Corpus Christi-area photos (Wikimedia Commons, CC). */
window.SPOTS = [
  {
    "id": "wildcat-park",
    "name": "Portland (Wildcat)",
    "location": "Portland, TX",
    "lat": 27.8651,
    "lon": -97.3310,
    "spotType": [
      "bay",
      "flat-water"
    ],
    "difficulty": "beginner",
    "description": "One of the best spots in the Corpus Christi area. Located in the bay, it is normally the windiest spot during the prevalent SE winds. Shallow knee-to-waist sandy bottom makes it great for learning; a large sandbar creates flat water close to shore and fun knee-high waves. Kiter-friendly with a shower, grassy launch, and lunch pavilion.",
    "conditions": {
      "wind": "SE thermal, reliable 17-21 mph",
      "season": "May-Sep",
      "waterType": "bay",
      "depth": "knee to waist"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil",
      "wing-foil"
    ],
    "images": [
      "images/spots/wildcat-park.jpg"
    ],
    "tips": [
      "Windiest spot on prevalent SE winds",
      "Shallow sandy bottom, great for learning",
      "Grassy launch, shower, lunch pavilion",
      "Wear booties — oyster shells near shore",
      "SE winds are onshore: keep distance from land"
    ],
    "nearby": [
      "Sunset Lake",
      "North Beach"
    ]
  },
  {
    "id": "north-beach",
    "name": "North Beach",
    "location": "Corpus Christi, TX",
    "lat": 27.8175,
    "lon": -97.3878,
    "spotType": [
      "beach"
    ],
    "difficulty": "intermediate",
    "description": "Located right in front of the USS Lexington Navy ship (stay clear of the wind shadows it creates). Deep, slightly choppy water with fun rollers once away from shore. Sandy beach makes launching and landing easy.",
    "conditions": {
      "wind": "SE thermal, 17-21 mph",
      "season": "May-Sep",
      "waterType": "beach/open",
      "depth": "deep"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "wing-foil"
    ],
    "images": [
      "images/spots/north-beach.jpg"
    ],
    "tips": [
      "Stay away from the Lexington wind shadow",
      "Deep, slightly choppy water with rollers",
      "Easy sandy beach launch",
      "Crowded in summer — ride away from shore"
    ],
    "nearby": [
      "McGee Beach",
      "Portland (Wildcat)"
    ]
  },
  {
    "id": "mcgee-beach",
    "name": "McGee Beach",
    "location": "Corpus Christi, TX",
    "lat": 27.7860,
    "lon": -97.3888,
    "spotType": [
      "beach"
    ],
    "difficulty": "intermediate",
    "description": "A downtown beach accessible year-round. Be careful of the jetties near the beach — they make a calmer swimming area but are hard to see when the tide is high.",
    "conditions": {
      "wind": "Variable, seasonal",
      "season": "Year-round",
      "waterType": "beach/open",
      "depth": "variable"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall",
      "winter",
      "year-round"
    ],
    "windDirections": [
      "SE",
      "S",
      "SW",
      "E",
      "NE"
    ],
    "disciplines": [
      "twintip-shallow"
    ],
    "images": [
      "images/spots/mcgee-beach.jpg"
    ],
    "tips": [
      "Watch for hard-to-see jetties",
      "Packed in summer — launch with care",
      "Watch for jet-ski riders"
    ],
    "nearby": [
      "North Beach",
      "Oleander (Cole Park)"
    ]
  },
  {
    "id": "oleander-cole-park",
    "name": "Oleander (Cole Park)",
    "location": "Corpus Christi, TX",
    "lat": 27.7664,
    "lon": -97.3861,
    "spotType": [
      "bay"
    ],
    "difficulty": "advanced",
    "description": "Waist-to-overhead water with a difficult launch off a steep hill and no safe downwind area. Suitable for advanced riders only.",
    "conditions": {
      "wind": "SE thermal, 17-21 mph",
      "season": "May-Sep",
      "waterType": "bay",
      "depth": "waist to overhead"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Advanced riders only",
      "Difficult launch off a steep hill",
      "No safe downwind bailout area"
    ],
    "nearby": [
      "McGee Beach"
    ]
  },
  {
    "id": "am-beach",
    "name": "A&M Beach",
    "location": "Corpus Christi, TX",
    "lat": 27.714,
    "lon": -97.323,
    "spotType": [
      "beach",
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "A small man-made beach across from Texas A&M–CC, surrounded by rock barriers. Launch off the sandy beach and walk to the south side of the barriers. Sandy knee-to-waist bottom near shore, deep water a short walk out. Only works on frontal NW, N, NE, or E winds.",
    "conditions": {
      "wind": "Frontal NW/N/NE/E",
      "season": "Fall-Spring fronts",
      "waterType": "protected/man-made",
      "depth": "knee to waist"
    },
    "seasonTags": [
      "fall",
      "winter",
      "spring"
    ],
    "windDirections": [
      "NW",
      "N",
      "NE",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Only works on frontal NW/N/NE/E winds",
      "Launch south of the rock barriers",
      "Sandy bottom near shore"
    ],
    "nearby": [
      "NAS Corpus Christi"
    ]
  },
  {
    "id": "oso-bay",
    "name": "Oso Bay",
    "location": "Corpus Christi, TX",
    "lat": 27.69167,
    "lon": -97.31111,
    "spotType": [
      "bay",
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "A nice, flat-water, large-area kite spot with a mud bottom. Can have heavy seaweed during parts of the season which makes for tough riding.",
    "conditions": {
      "wind": "SE thermal, 17-21 mph",
      "season": "May-Sep",
      "waterType": "flat",
      "depth": "shallow"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Big, flat-water area",
      "Mud bottom",
      "Seaweed can make riding tough in season"
    ],
    "nearby": [
      "NAS Corpus Christi"
    ]
  },
  {
    "id": "nas-corpus-christi",
    "name": "NAS Corpus Christi",
    "location": "Corpus Christi, TX",
    "lat": 27.6925,
    "lon": -97.288,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "Requires a military ID or MWR Guest Card for base access. Grassy launch with shallow, sandy, fairly flat water; good on a SE wind. Experts can play in the flats downwind of the first jetty.",
    "conditions": {
      "wind": "SE thermal, 17-21 mph",
      "season": "May-Sep",
      "waterType": "flat",
      "depth": "shallow"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Needs military ID or MWR Guest Card",
      "Grassy launch, shallow sandy flat water",
      "Experts: flats downwind of the first jetty"
    ],
    "nearby": [
      "Oso Bay"
    ]
  },
  {
    "id": "grassy-point-carpets",
    "name": "Grassy Point / Carpets",
    "location": "Corpus Christi, TX",
    "lat": 27.6120,
    "lon": -97.2988,
    "spotType": [
      "bay"
    ],
    "difficulty": "intermediate",
    "description": "Works on N, E, and S wind directions. Accessed by driving through the Marina; there is a charge to park/launch ($4/day or $100/year). Deeper water and the closest access to the Brozil riding spot. Fresh water for rinsing gear.",
    "conditions": {
      "wind": "N/E/S winds",
      "season": "Year-round",
      "waterType": "bay",
      "depth": "deep"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall",
      "winter",
      "year-round"
    ],
    "windDirections": [
      "N",
      "E",
      "S"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Works on N, E, and S winds",
      "Park/launch fee through the Marina",
      "Closest access to Brozil",
      "Fresh water for rinsing"
    ],
    "nearby": [
      "Brozil"
    ]
  },
  {
    "id": "brozil",
    "name": "Brozil",
    "location": "Corpus Christi, TX",
    "lat": 27.6060,
    "lon": -97.2870,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "advanced",
    "description": "Not a launch — a riding spot reached by launching at nearby Grassy Point. Ride with friends as it is remote and far from the launch. Narrow entrance, best at high tide. The flattest water in Corpus with little islands to ride around and jump over; depth ranges from inches to several feet.",
    "conditions": {
      "wind": "N/E/S winds",
      "season": "Year-round",
      "waterType": "flat",
      "depth": "inches to several feet"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall",
      "winter",
      "year-round"
    ],
    "windDirections": [
      "N",
      "E",
      "S"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Remote — ride with friends",
      "Reached by launching at Grassy Point",
      "Flattest water in Corpus",
      "Best at high tide; narrow entrance"
    ],
    "nearby": [
      "Grassy Point / Carpets"
    ]
  },
  {
    "id": "packery-channel",
    "name": "Packery Channel",
    "location": "Corpus Christi, TX",
    "lat": 27.6355,
    "lon": -97.2330,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "Flat-water riding in knee-to-waist deep water with a grass bottom. Booties required due to oyster shells. Do not ride in the boat channel; the best riding is across the channel from the launch area.",
    "conditions": {
      "wind": "SE thermal, 17-21 mph",
      "season": "May-Sep",
      "waterType": "flat",
      "depth": "knee to waist"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Flat water, grass bottom",
      "Booties required — oyster shells",
      "Avoid the boat channel",
      "Best riding across from the launch"
    ],
    "nearby": [
      "South Packery",
      "JP Luby"
    ]
  },
  {
    "id": "south-packery",
    "name": "South Packery",
    "location": "Corpus Christi, TX",
    "lat": 27.6180,
    "lon": -97.2095,
    "spotType": [
      "beach"
    ],
    "difficulty": "advanced",
    "description": "Ocean-side spot on the south side of Packery Channel. The jetty makes good waves during a strong SE wind. Large beach for launching; drive further down if crowded. Very popular for surfing — always launch and ride downwind of surfers, swimmers, and fishermen.",
    "conditions": {
      "wind": "Strong SE, 17-21 mph",
      "season": "May-Sep",
      "waterType": "ocean/wave",
      "depth": "deep"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "wing-foil"
    ],
    "images": [],
    "tips": [
      "Jetty waves on strong SE wind",
      "Large beach launch",
      "Stay downwind of surfers and swimmers"
    ],
    "nearby": [
      "JP Luby",
      "Packery Channel"
    ]
  },
  {
    "id": "jp-luby",
    "name": "JP Luby",
    "location": "Corpus Christi, TX",
    "lat": 27.6237,
    "lon": -97.1983,
    "spotType": [
      "beach"
    ],
    "difficulty": "advanced",
    "description": "Ocean-side spot on the north side of Packery Channel. The jetty makes good waves during a strong SE wind. Large beach for launching; drive further down if crowded. Very popular for surfing — always launch and ride downwind of surfers, swimmers, and fishermen.",
    "conditions": {
      "wind": "Strong SE, 17-21 mph",
      "season": "May-Sep",
      "waterType": "ocean/wave",
      "depth": "deep"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E"
    ],
    "disciplines": [
      "twintip-shallow"
    ],
    "images": [],
    "tips": [
      "Jetty waves on strong SE wind",
      "Large beach launch",
      "Stay downwind of surfers and swimmers"
    ],
    "nearby": [
      "South Packery",
      "Packery Channel"
    ]
  },
  {
    "id": "fish-pass",
    "name": "Fish Pass",
    "location": "Mustang Island, TX",
    "lat": 27.6930,
    "lon": -97.1840,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "A good flat-water spot. A 4-wheel-drive vehicle may be required to reach the launch and it can be impassable after heavy rain. A large riding area created by a sandbar with knee-to-waist water and a grass bottom. Works best on NW winds.",
    "conditions": {
      "wind": "NW fronts",
      "season": "Fall-Spring fronts",
      "waterType": "flat",
      "depth": "knee to waist"
    },
    "seasonTags": [
      "fall",
      "winter",
      "spring"
    ],
    "windDirections": [
      "NW",
      "N",
      "W"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Works best on NW winds",
      "4WD may be needed; impassable after heavy rain",
      "Big sandbar riding area, grass bottom"
    ],
    "nearby": [
      "Tanks"
    ]
  },
  {
    "id": "tanks",
    "name": "Tanks",
    "location": "Mustang Island, TX",
    "lat": 27.7160,
    "lon": -97.1550,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "intermediate",
    "description": "Private property — please be respectful. A large area of flat, shallow water with a slippery mud/sand bottom. Works on any wind direction but is gustier on SE winds. Watch for gas pipes along the road.",
    "conditions": {
      "wind": "Any direction (gusty on SE)",
      "season": "Year-round",
      "waterType": "flat",
      "depth": "shallow"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall",
      "winter",
      "year-round"
    ],
    "windDirections": [
      "N",
      "NE",
      "E",
      "SE",
      "S",
      "SW",
      "W",
      "NW"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil"
    ],
    "images": [],
    "tips": [
      "Private property — be respectful",
      "Works on any wind direction",
      "Gustier on SE winds",
      "Watch for gas pipes along the road"
    ],
    "nearby": [
      "Fish Pass"
    ]
  },
  {
    "id": "port-aransas",
    "name": "Port Aransas",
    "location": "Port Aransas, TX",
    "lat": 27.8323,
    "lon": -97.0504,
    "spotType": [
      "beach"
    ],
    "difficulty": "advanced",
    "description": "The best wave-riding spot when a cold front brings strong NE winds. Easy beach launch with few beachgoers during cold-front conditions. A long rock jetty gives flat water near the jetty and rolling waves the further out you go — wing out to the rollers and surf glassy swells all the way back to shore.",
    "conditions": {
      "wind": "Strong NE cold fronts",
      "season": "Fall-Spring fronts",
      "waterType": "ocean/wave",
      "depth": "deep"
    },
    "seasonTags": [
      "fall",
      "winter",
      "spring"
    ],
    "windDirections": [
      "NE",
      "N",
      "E"
    ],
    "disciplines": [
      "twintip-shallow",
      "wing-foil"
    ],
    "images": [
      "images/spots/port-aransas.jpg"
    ],
    "tips": [
      "Best on strong NE cold-front winds",
      "Easy beach launch, uncrowded in fronts",
      "Long jetty: flat near it, rollers further out"
    ],
    "nearby": [
      "South Packery",
      "JP Luby"
    ]
  },
  {
    "id": "sunset-lake",
    "name": "Sunset Lake",
    "location": "Portland, TX",
    "lat": 27.8590,
    "lon": -97.3500,
    "spotType": [
      "flat-water"
    ],
    "difficulty": "beginner",
    "description": "An easy-access, lots-of-parking, flat-water spot protected from open water — the place to learn a new trick. Rides in the regular SE winds and even NW when a front comes through. Water gets deep just 10 feet from shore, deep enough for the longest hydrofoil masts.",
    "conditions": {
      "wind": "SE thermal; NW on fronts",
      "season": "May-Sep",
      "waterType": "flat",
      "depth": "deep near shore"
    },
    "seasonTags": [
      "spring",
      "summer",
      "fall"
    ],
    "windDirections": [
      "SE",
      "S",
      "E",
      "NW"
    ],
    "disciplines": [
      "twintip-shallow",
      "kite-foil",
      "wing-foil"
    ],
    "images": [
      "images/spots/sunset-lake.jpg"
    ],
    "tips": [
      "Easy access, lots of parking",
      "Protected flat water — great for learning",
      "Rides SE and NW (frontal) winds",
      "Deep enough for long foil masts"
    ],
    "nearby": [
      "Portland (Wildcat)"
    ]
  }
];
