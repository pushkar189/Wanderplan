export const destinationColors = {
  // Bali
  "Kuta": "#f97316",
  "Gili Air": "#0ea5e9",
  "Seminyak": "#10b981",
  "Departure": "#64748b",
  // Europe
  "London": "#ef4444",
  "Amsterdam": "#f97316",
  "Berlin": "#eab308",
  "Prague": "#22c55e",
  "Vienna": "#8b5cf6",
  "Krak\xF3w": "#ec4899",
  "Budapest": "#06b6d4",
  "Ljubljana": "#10b981",
  "Venice": "#6366f1",
  "Rome": "#ef4444",
  "Florence": "#f59e0b",
  "Swiss Alps": "#3b82f6",
  "Paris": "#ec4899"
};
export const baliTrip = {
  id: "bali",
  name: "6 Nights in Bali",
  shortName: "Bali 6N",
  days: 7,
  cities: 4,
  countries: 1,
  distance: "180 km",
  tagline: "Island paradise awaits",
  centerCoordinates: [115.1889, -8.4095],
  zoom: 9,
  itinerary: [
    {
      day: 1,
      dayName: "Saturday",
      date: "Mar 15",
      city: "Kuta",
      coordinates: [115.1667, -8.7167],
      description: "Arrive at Denpasar Airport and transfer to Kuta",
      activities: {
        morning: "Flight arrival at Ngurah Rai International Airport",
        afternoon: "Check-in & settle at your beachfront resort",
        evening: "Leisure time to explore Kuta Beach"
      },
      meals: { breakfast: false, lunch: false, dinner: false },
      experiences: [],
      emoji: "\u2708\uFE0F"
    },
    {
      day: 2,
      dayName: "Sunday",
      date: "Mar 16",
      city: "Kuta",
      coordinates: [115.54, -8.7273],
      description: "Explore the stunning West Nusa Penida",
      activities: {
        morning: "Speedboat to Nusa Penida Island",
        afternoon: "Visit Kelingking Beach, Angel Billabong, Broken Beach",
        evening: "Return to Kuta & dinner at leisure"
      },
      meals: { breakfast: true, lunch: true, dinner: false },
      experiences: [
        { name: "West Nusa Penida Private Tour", type: "included" },
        { name: "Return boat tickets", type: "included" }
      ],
      highlight: true,
      highlightText: "Iconic T-Rex cliff viewpoint",
      emoji: "\u{1F3DD}\uFE0F"
    },
    {
      day: 3,
      dayName: "Monday",
      date: "Mar 17",
      city: "Kuta",
      coordinates: [115.0865, -8.621],
      description: "Water sports and cultural sunset experience",
      activities: {
        morning: "Water activities at Tanjung Benoa",
        afternoon: "Free time at Kuta Beach",
        evening: "Tanah Lot Temple sunset tour"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Parasailing Adventure", type: "included" },
        { name: "Banana Boat Ride", type: "included" },
        { name: "Jet Ski Experience", type: "optional", price: 45, category: "Adventure" },
        { name: "Tanah Lot Sunset Tour", type: "included" }
      ],
      highlight: true,
      highlightText: "Magical sunset at sea temple",
      emoji: "\u{1F305}"
    },
    {
      day: 4,
      dayName: "Tuesday",
      date: "Mar 18",
      city: "Gili Air",
      coordinates: [116.0782, -8.3576],
      description: "Island hopping to the tranquil Gili Air",
      activities: {
        morning: "Ferry transfer from Bali to Gili Air",
        afternoon: "Check-in & beach relaxation",
        evening: "Sunset drinks by the shore"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Snorkeling Trip", type: "optional", price: 35, category: "Water Sports" },
        { name: "Glass Bottom Boat", type: "optional", price: 25, category: "Water Sports" }
      ],
      emoji: "\u26F5",
      transfer: {
        from: "Kuta",
        to: "Gili Air",
        method: "Ferry",
        duration: "~2 hrs"
      }
    },
    {
      day: 5,
      dayName: "Wednesday",
      date: "Mar 19",
      city: "Seminyak",
      coordinates: [115.158, -8.6909],
      description: "Transfer to trendy Seminyak",
      activities: {
        morning: "Ferry back to Bali",
        afternoon: "Check-in at Seminyak boutique hotel",
        evening: "Explore Seminyak dining & nightlife"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Spa Treatment", type: "optional", price: 60, category: "Wellness" }
      ],
      emoji: "\u{1F3D6}\uFE0F",
      transfer: {
        from: "Gili Air",
        to: "Seminyak",
        method: "Ferry",
        duration: "~2.5 hrs"
      }
    },
    {
      day: 6,
      dayName: "Thursday",
      date: "Mar 20",
      city: "Seminyak",
      coordinates: [115.28, -8.4318],
      description: "Ubud cultural immersion day trip",
      activities: {
        morning: "Kintamani Volcano & coffee plantation",
        afternoon: "Tegalalang Rice Terraces & Ubud Monkey Forest",
        evening: "Tegenungan Waterfall visit"
      },
      meals: { breakfast: true, lunch: true, dinner: false },
      experiences: [
        { name: "Kintamani Volcano Viewpoint", type: "included" },
        { name: "Tegalalang Rice Terraces", type: "included" },
        { name: "Ubud Monkey Forest", type: "included" },
        { name: "Luwak Coffee Tasting", type: "included" },
        { name: "Tegenungan Waterfall", type: "included" }
      ],
      highlight: true,
      highlightText: "Full cultural immersion day",
      emoji: "\u{1F33F}"
    },
    {
      day: 7,
      dayName: "Friday",
      date: "Mar 21",
      city: "Departure",
      coordinates: [115.1671, -8.7482],
      description: "Farewell to Bali",
      activities: {
        morning: "Breakfast & hotel checkout",
        afternoon: "Transfer to Ngurah Rai Airport"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [],
      emoji: "\u{1F44B}"
    }
  ]
};
export const europeTrip = {
  id: "europe",
  name: "European Trail \u2013 23 Days",
  shortName: "Europe 23D",
  days: 23,
  cities: 13,
  countries: 8,
  distance: "4,200 km",
  tagline: "13 cities \xB7 8 countries \xB7 1 lifetime",
  centerCoordinates: [13, 49],
  zoom: 4,
  itinerary: [
    {
      day: 1,
      dayName: "Monday",
      date: "Jun 1",
      city: "London",
      coordinates: [-0.1278, 51.5074],
      description: "Journey begins! Cross the Channel to Amsterdam",
      activities: {
        morning: "Depart from London",
        afternoon: "Ferry crossing Dover to Calais",
        evening: "Arrive in Amsterdam, check-in"
      },
      meals: { breakfast: false, lunch: false, dinner: true },
      experiences: [],
      emoji: "\u{1F68C}"
    },
    {
      day: 2,
      dayName: "Tuesday",
      date: "Jun 2",
      city: "Amsterdam",
      coordinates: [4.9041, 52.3676],
      description: "Explore the Venice of the North",
      activities: {
        morning: "Free time to explore canals",
        afternoon: "Visit Anne Frank House area",
        evening: "Amsterdam nightlife experience"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Canal Cruise", type: "optional", price: 29, category: "Tour" },
        { name: "Clogs & Cheese Farm Visit", type: "optional", price: 42, category: "Culture" }
      ],
      emoji: "\u{1F6B2}"
    },
    {
      day: 3,
      dayName: "Wednesday",
      date: "Jun 3",
      city: "Berlin",
      coordinates: [13.405, 52.52],
      description: "Travel to Germany's vibrant capital",
      activities: {
        morning: "Depart Amsterdam",
        afternoon: "Arrive Berlin, East Side Gallery visit",
        evening: "Berlin orientation tour"
      },
      meals: { breakfast: true, lunch: false, dinner: true },
      experiences: [
        { name: "East Side Gallery", type: "included" },
        { name: "Berlin Walking Tour", type: "included" }
      ],
      emoji: "\u{1F3AD}"
    },
    {
      day: 4,
      dayName: "Thursday",
      date: "Jun 4",
      city: "Berlin",
      coordinates: [13.405, 52.52],
      description: "Discover Berlin's rich history",
      activities: {
        morning: "Brandenburg Gate & Reichstag",
        afternoon: "Checkpoint Charlie & Berlin Wall",
        evening: "Free time in Kreuzberg"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Historical Walking Tour", type: "optional", price: 15, category: "History" },
        { name: "Alternative Berlin Tour", type: "optional", price: 35, category: "Culture" }
      ],
      emoji: "\u{1F3DB}\uFE0F"
    },
    {
      day: 5,
      dayName: "Friday",
      date: "Jun 5",
      city: "Prague",
      coordinates: [14.4378, 50.0755],
      description: "Through Dresden to magical Prague",
      activities: {
        morning: "Depart Berlin via Dresden",
        afternoon: "Dresden photo stop, continue to Prague",
        evening: "Prague Old Town foot tour"
      },
      meals: { breakfast: true, lunch: false, dinner: true },
      experiences: [
        { name: "Dresden Highlights", type: "included" },
        { name: "Prague Foot Tour", type: "included" }
      ],
      emoji: "\u{1F3F0}",
      transfer: { from: "Berlin", to: "Prague", method: "Coach", duration: "~5 hrs" }
    },
    {
      day: 6,
      dayName: "Saturday",
      date: "Jun 6",
      city: "Prague",
      coordinates: [14.4378, 50.0755],
      description: "Free day in the City of a Hundred Spires",
      activities: {
        morning: "Charles Bridge at sunrise",
        afternoon: "Prague Castle complex",
        evening: "Traditional Czech dinner option"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Traditional Czech Evening", type: "optional", price: 47, category: "Food" }
      ],
      emoji: "\u{1F37A}"
    },
    {
      day: 7,
      dayName: "Sunday",
      date: "Jun 7",
      city: "Vienna",
      coordinates: [16.3738, 48.2082],
      description: "Visit the haunting Bone Church en route to Vienna",
      activities: {
        morning: "Depart Prague",
        afternoon: "Kutn\xE1 Hora Bone Church visit",
        evening: "Arrive Vienna, evening at leisure"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Sedlec Ossuary (Bone Church)", type: "included" }],
      highlight: true,
      highlightText: "Unique chapel decorated with human bones",
      emoji: "\u{1F480}",
      transfer: { from: "Prague", to: "Vienna", method: "Coach", duration: "~5 hrs" }
    },
    {
      day: 8,
      dayName: "Monday",
      date: "Jun 8",
      city: "Vienna",
      coordinates: [16.3738, 48.2082],
      description: "Imperial Vienna exploration",
      activities: {
        morning: "Sch\xF6nbrunn Palace gardens",
        afternoon: "St. Stephen's Cathedral & Hofburg",
        evening: "Optional classical concert"
      },
      meals: { breakfast: true, lunch: false, dinner: true },
      experiences: [{ name: "Classical Concert", type: "optional", price: 37, category: "Culture" }],
      emoji: "\u{1F3BB}"
    },
    {
      day: 9,
      dayName: "Tuesday",
      date: "Jun 9",
      city: "Krak\xF3w",
      coordinates: [19.9449, 50.0647],
      description: "Somber visit to Auschwitz-Birkenau",
      activities: {
        morning: "Depart Vienna",
        afternoon: "Auschwitz-Birkenau Memorial visit",
        evening: "Arrive Krak\xF3w"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Auschwitz-Birkenau Guided Tour", type: "included" }],
      highlight: true,
      highlightText: "A profound and important memorial",
      emoji: "\u{1F56F}\uFE0F",
      transfer: { from: "Vienna", to: "Krak\xF3w", method: "Coach", duration: "~6 hrs" }
    },
    {
      day: 10,
      dayName: "Wednesday",
      date: "Jun 10",
      city: "Krak\xF3w",
      coordinates: [19.9449, 50.0647],
      description: "Explore Krak\xF3w's medieval charm",
      activities: {
        morning: "Wawel Castle & Cathedral",
        afternoon: "Main Market Square & Cloth Hall",
        evening: "Optional Polish pierogi evening"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Polish Pierogi Evening", type: "optional", price: 49, category: "Food" }],
      emoji: "\u{1F95F}"
    },
    {
      day: 11,
      dayName: "Thursday",
      date: "Jun 11",
      city: "Budapest",
      coordinates: [19.0402, 47.4979],
      description: "Journey to the Pearl of the Danube",
      activities: {
        morning: "Depart Krak\xF3w",
        afternoon: "Photo stop in Bansk\xE1 Bystrica",
        evening: "Arrive Budapest, optional river cruise"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Evening River Cruise + Dinner", type: "optional", price: 80, category: "Tour" }],
      emoji: "\u{1F309}",
      transfer: { from: "Krak\xF3w", to: "Budapest", method: "Coach", duration: "~7 hrs" }
    },
    {
      day: 12,
      dayName: "Friday",
      date: "Jun 12",
      city: "Budapest",
      coordinates: [19.0402, 47.4979],
      description: "Discover Buda and Pest",
      activities: {
        morning: "Fisherman's Bastion & Matthias Church",
        afternoon: "Hungarian Parliament Building",
        evening: "Optional thermal baths experience"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Sz\xE9chenyi Thermal Baths", type: "optional", price: 63, category: "Wellness" }],
      highlight: true,
      highlightText: "Famous Hungarian thermal spa",
      emoji: "\u2668\uFE0F"
    },
    {
      day: 13,
      dayName: "Saturday",
      date: "Jun 13",
      city: "Ljubljana",
      coordinates: [14.5058, 46.0569],
      description: "Lake Bled and Slovenia's capital",
      activities: {
        morning: "Depart Budapest",
        afternoon: "Lake Bled visit & cream cake",
        evening: "Ljubljana orientation walk"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Lake Bled Visit", type: "included" },
        { name: "Ljubljana Walking Tour", type: "included" }
      ],
      highlight: true,
      highlightText: "Fairy-tale island church on Alpine lake",
      emoji: "\u{1F3D4}\uFE0F",
      transfer: { from: "Budapest", to: "Ljubljana", method: "Coach", duration: "~5 hrs" }
    },
    {
      day: 14,
      dayName: "Sunday",
      date: "Jun 14",
      city: "Venice",
      coordinates: [12.3155, 45.4408],
      description: "La Serenissima awaits",
      activities: {
        morning: "Depart Ljubljana",
        afternoon: "Arrive Venice, motoscafo cruise",
        evening: "St. Mark's Square & Rialto Bridge"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Motoscafo Water Taxi Cruise", type: "included" },
        { name: "Gondola Ride", type: "optional", price: 29, category: "Tour" },
        { name: "Venetian Food Tour", type: "optional", price: 48, category: "Food" }
      ],
      emoji: "\u{1F3AD}",
      transfer: { from: "Ljubljana", to: "Venice", method: "Coach", duration: "~3 hrs" }
    },
    {
      day: 15,
      dayName: "Monday",
      date: "Jun 15",
      city: "Rome",
      coordinates: [12.4964, 41.9028],
      description: "Travel to the Eternal City",
      activities: {
        morning: "Last morning in Venice",
        afternoon: "Travel to Rome",
        evening: "Arrive Rome, Trastevere area"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Pasta Cooking Class", type: "optional", price: 55, category: "Food" }],
      emoji: "\u{1F35D}",
      transfer: { from: "Venice", to: "Rome", method: "Train", duration: "~4 hrs" }
    },
    {
      day: 16,
      dayName: "Tuesday",
      date: "Jun 16",
      city: "Rome",
      coordinates: [12.4964, 41.9028],
      description: "Ancient Rome exploration",
      activities: {
        morning: "Vatican Museums & Sistine Chapel",
        afternoon: "Colosseum & Roman Forum",
        evening: "Trevi Fountain at night"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Skip-the-Line Colosseum Tour", type: "optional", price: 55, category: "History" }],
      highlight: true,
      highlightText: "Iconic ancient amphitheater",
      emoji: "\u{1F3DB}\uFE0F"
    },
    {
      day: 17,
      dayName: "Wednesday",
      date: "Jun 17",
      city: "Florence",
      coordinates: [11.2558, 43.7696],
      description: "Pisa and Renaissance Florence",
      activities: {
        morning: "Depart Rome",
        afternoon: "Leaning Tower of Pisa photo stop",
        evening: "Arrive Florence, Piazza della Signoria"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Pisa Visit", type: "included" },
        { name: "Tuscan Dinner Experience", type: "optional", price: 46, category: "Food" }
      ],
      emoji: "\u{1F5FC}",
      transfer: { from: "Rome", to: "Florence", method: "Coach", duration: "~4 hrs" }
    },
    {
      day: 18,
      dayName: "Thursday",
      date: "Jun 18",
      city: "Florence",
      coordinates: [11.2558, 43.7696],
      description: "Art and architecture in Florence",
      activities: {
        morning: "Uffizi Gallery area",
        afternoon: "Ponte Vecchio & leather markets",
        evening: "Piazzale Michelangelo sunset"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Florence Walking Tour", type: "optional", price: 12, category: "Tour" }],
      emoji: "\u{1F3A8}"
    },
    {
      day: 19,
      dayName: "Friday",
      date: "Jun 19",
      city: "Swiss Alps",
      coordinates: [7.8632, 46.6863],
      description: "Into the majestic Swiss Alps",
      activities: {
        morning: "Depart Florence",
        afternoon: "Arrive Interlaken, Alpine scenery",
        evening: "Optional fondue dinner"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [{ name: "Swiss Fondue Dinner", type: "optional", price: 36, category: "Food" }],
      emoji: "\u{1F3D4}\uFE0F",
      transfer: { from: "Florence", to: "Swiss Alps", method: "Coach", duration: "~6 hrs" }
    },
    {
      day: 20,
      dayName: "Saturday",
      date: "Jun 20",
      city: "Swiss Alps",
      coordinates: [7.8632, 46.6863],
      description: "Adventure day in the Alps",
      activities: {
        morning: "Free time for adventure activities",
        afternoon: "Explore Interlaken town",
        evening: "Relax with mountain views"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "Paragliding Experience", type: "optional", price: 189, category: "Adventure" },
        { name: "Jungfrau Mountain Excursion", type: "optional", price: 178, category: "Tour" }
      ],
      highlight: true,
      highlightText: "Top of Europe adventure",
      emoji: "\u{1FA82}"
    },
    {
      day: 21,
      dayName: "Sunday",
      date: "Jun 21",
      city: "Paris",
      coordinates: [2.3522, 48.8566],
      description: "Bonjour Paris!",
      activities: {
        morning: "Depart Swiss Alps",
        afternoon: "Arrive Paris",
        evening: "Paris by night tour"
      },
      meals: { breakfast: true, lunch: false, dinner: true },
      experiences: [{ name: "Paris Night Tour", type: "included" }],
      emoji: "\u{1F5FC}",
      transfer: { from: "Swiss Alps", to: "Paris", method: "Coach", duration: "~6 hrs" }
    },
    {
      day: 22,
      dayName: "Monday",
      date: "Jun 22",
      city: "Paris",
      coordinates: [2.3522, 48.8566],
      description: "Final day in the City of Light",
      activities: {
        morning: "Eiffel Tower & Champs-\xC9lys\xE9es",
        afternoon: "Louvre & French perfumery visit",
        evening: "Optional farewell dinner or cabaret"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [
        { name: "French Perfumery Experience", type: "included" },
        { name: "Farewell Dinner", type: "optional", price: 45, category: "Food" },
        { name: "Moulin Rouge Cabaret", type: "optional", price: 92, category: "Entertainment" }
      ],
      highlight: true,
      highlightText: "Romantic finale in Paris",
      emoji: "\u{1F942}"
    },
    {
      day: 23,
      dayName: "Tuesday",
      date: "Jun 23",
      city: "London",
      coordinates: [-0.1278, 51.5074],
      description: "Journey home",
      activities: {
        morning: "Depart Paris",
        afternoon: "Ferry Calais to Dover",
        evening: "Arrive London, tour ends"
      },
      meals: { breakfast: true, lunch: false, dinner: false },
      experiences: [],
      emoji: "\u{1F3E0}"
    }
  ]
};
export const trips = [baliTrip, europeTrip];
