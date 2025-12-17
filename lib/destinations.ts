export type Destination = {
  slug: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  avgPrice: number;
  wifi: string;
  blurb: string;
};

export type Space = {
  slug: string;
  title: string;
  destinationSlug: string;
  price: number;
  stayLength: string;
  amenities: string[];
  highlights: string[];
  image: string;
};

export const destinations: Destination[] = [
  {
    slug: "bali-indonesia",
    city: "Bali",
    country: "Indonesia",
    latitude: -8.4095,
    longitude: 115.1889,
    avgPrice: 950,
    wifi: "120 Mbps",
    blurb: "Tropical coworking paradise with rice field sunsets."
  },
  {
    slug: "lisbon-portugal",
    city: "Lisbon",
    country: "Portugal",
    latitude: 38.7223,
    longitude: -9.1393,
    avgPrice: 1100,
    wifi: "200 Mbps",
    blurb: "Sun-soaked streets, surf breaks, and café culture."
  },
  {
    slug: "barcelona-spain",
    city: "Barcelona",
    country: "Spain",
    latitude: 41.3851,
    longitude: 2.1734,
    avgPrice: 1250,
    wifi: "180 Mbps",
    blurb: "Mediterranean energy, art, and late-night tapas."
  },
  {
    slug: "mexico-city-mexico",
    city: "Mexico City",
    country: "Mexico",
    latitude: 19.4326,
    longitude: -99.1332,
    avgPrice: 900,
    wifi: "140 Mbps",
    blurb: "Cosmopolitan neighborhoods with a rich culinary scene."
  },
  {
    slug: "chiang-mai-thailand",
    city: "Chiang Mai",
    country: "Thailand",
    latitude: 18.7883,
    longitude: 98.9853,
    avgPrice: 700,
    wifi: "150 Mbps",
    blurb: "Slow-paced mountain life with vibrant night markets."
  },
  {
    slug: "medellin-colombia",
    city: "Medellín",
    country: "Colombia",
    latitude: 6.2476,
    longitude: -75.5658,
    avgPrice: 850,
    wifi: "160 Mbps",
    blurb: "Year-round spring weather and creative community."
  },
  {
    slug: "dubai-uae",
    city: "Dubai",
    country: "UAE",
    latitude: 25.2048,
    longitude: 55.2708,
    avgPrice: 1800,
    wifi: "250 Mbps",
    blurb: "Futuristic skyline with luxe co-living towers."
  },
  {
    slug: "cape-town-south-africa",
    city: "Cape Town",
    country: "South Africa",
    latitude: -33.9249,
    longitude: 18.4241,
    avgPrice: 950,
    wifi: "130 Mbps",
    blurb: "Ocean, mountains, and design-forward neighborhoods."
  },
  {
    slug: "tbilisi-georgia",
    city: "Tbilisi",
    country: "Georgia",
    latitude: 41.7151,
    longitude: 44.8271,
    avgPrice: 800,
    wifi: "120 Mbps",
    blurb: "Old-world charm with fast-growing nomad circles."
  }
];

export const spaces: Space[] = [
  {
    slug: "bali-horizon-villa",
    title: "Horizon Villa",
    destinationSlug: "bali-indonesia",
    price: 1150,
    stayLength: "1-3 months",
    amenities: ["Pool access", "Onsite cafe", "24/7 workspace"],
    highlights: ["Sunset yoga decks", "Farm-to-table dinners", "Scooter-friendly lanes"],
    image: "https://images.unsplash.com/photo-1491884662610-dfcd28f30cf8?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "lisbon-atelier-house",
    title: "Atelier House",
    destinationSlug: "lisbon-portugal",
    price: 1350,
    stayLength: "1-6 months",
    amenities: ["Roof terrace", "Fiber internet", "Podcast room"],
    highlights: ["Alfama views", "Weekly pastel de nata drops", "Surf weekends"],
    image: "https://images.unsplash.com/photo-1529429617124-aee7fc9d1640?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "barcelona-courtyard-loft",
    title: "Courtyard Loft",
    destinationSlug: "barcelona-spain",
    price: 1425,
    stayLength: "2-6 months",
    amenities: ["Design library", "Event courtyard", "Cold brew on tap"],
    highlights: ["Gothic Quarter strolls", "Tapas crawls", "Beach sunrise runs"],
    image: "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "mexico-city-roma-residence",
    title: "Roma Residence",
    destinationSlug: "mexico-city-mexico",
    price: 1050,
    stayLength: "1-4 months",
    amenities: ["Courtyard garden", "Chef's kitchen", "Wellness studio"],
    highlights: ["Street food safaris", "Gallery nights", "Sunday bike rides"],
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "chiang-mai-lanna-collective",
    title: "Lanna Collective",
    destinationSlug: "chiang-mai-thailand",
    price: 820,
    stayLength: "1-3 months",
    amenities: ["Jungle pool", "Quiet pods", "Tea bar"],
    highlights: ["Mountain hikes", "Night bazaar trips", "Café hopping"],
    image: "https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "medellin-canopy-house",
    title: "Canopy House",
    destinationSlug: "medellin-colombia",
    price: 980,
    stayLength: "1-5 months",
    amenities: ["Sky cowork", "Cinema room", "Salsa nights"],
    highlights: ["Eternal spring", "Café culture", "Weekend paragliding"],
    image: "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "dubai-skyline-hub",
    title: "Skyline Hub",
    destinationSlug: "dubai-uae",
    price: 1950,
    stayLength: "1-3 months",
    amenities: ["Infinity pool", "Private phone booths", "Gym membership"],
    highlights: ["Desert sunrise trips", "Marina runs", "Rooftop socials"],
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "cape-town-atlantic-house",
    title: "Atlantic House",
    destinationSlug: "cape-town-south-africa",
    price: 1180,
    stayLength: "1-4 months",
    amenities: ["Ocean deck", "Fiber internet", "Climbing wall"],
    highlights: ["Table Mountain hikes", "Wine country weekends", "Design markets"],
    image: "https://images.unsplash.com/photo-1433838552652-f9a46b332c40?auto=format&fit=crop&w=1600&q=80"
  },
  {
    slug: "tbilisi-courtyard-studios",
    title: "Courtyard Studios",
    destinationSlug: "tbilisi-georgia",
    price: 860,
    stayLength: "1-6 months",
    amenities: ["Art studio", "Sauna", "Community dinners"],
    highlights: ["Old town walks", "Sulfur baths", "Day trips to Kazbegi"],
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1600&q=80"
  }
];

export const howItWorks = [
  {
    title: "Discover",
    description: "Explore curated hubs tailored for remote creatives and founders."
  },
  {
    title: "Connect",
    description: "Join a vetted community before you land with intros and events."
  },
  {
    title: "Live",
    description: "Arrive to turnkey homes, fiber internet, and inspiring neighbors."
  }
];

