export interface Chef {
  id: string;
  name: string;
  title: string;
  portrait: string;
  abstractArt: string;
  bio: string;
  philosophy: string;
  signatureDishes: string[];
  awards: string[];
  origin: string;
  colorTheme: "ruby" | "sapphire" | "gold" | "emerald" | "amethyst";
}

export const chefs: Chef[] = [
  {
    id: "1",
    name: "Alexandre Laurent",
    title: "Executive Chef & Culinary Director",
    portrait: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
    abstractArt: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80",
    bio: "With over 20 years of experience in Michelin-starred kitchens across Europe, Chef Alexandre brings a revolutionary approach to modern gastronomy.",
    philosophy: "Food is not just sustenance—it's a canvas for emotional storytelling. Every dish should evoke a memory, spark a conversation, or challenge a perception.",
    signatureDishes: ["Celestial Tartare", "Golden Heritage", "Crimson Velvet"],
    awards: ["3 Michelin Stars", "James Beard Award 2024", "World's 50 Best Restaurants #7"],
    origin: "Lyon, France",
    colorTheme: "gold",
  },
  {
    id: "2",
    name: "Hiroshi Tanaka",
    title: "Head Chef - Seafood & Asian Fusion",
    portrait: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=800&q=80",
    abstractArt: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80",
    bio: "Trained in Tokyo's finest kaiseki restaurants and later at Noma, Chef Hiroshi masterfully blends Japanese precision with Nordic innovation.",
    philosophy: "Respect the ingredient. Let nature speak through your hands, not over them.",
    signatureDishes: ["Ocean's Whisper", "Zen Garden", "Umami Dreams"],
    awards: ["2 Michelin Stars", "Best Asian Chef 2023", "San Pellegrino Young Chef Award"],
    origin: "Tokyo, Japan",
    colorTheme: "sapphire",
  },
  {
    id: "3",
    name: "Isabelle Moreau",
    title: "Pastry Chef & Dessert Artisan",
    portrait: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80",
    abstractArt: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    bio: "A former architect turned pastry chef, Isabelle constructs desserts that defy gravity and expectations.",
    philosophy: "Dessert is the crescendo of the meal—the final note that lingers in memory long after the plate is cleared.",
    signatureDishes: ["Architectural Chocolate", "Rose Garden Soufflé", "Golden Sphere"],
    awards: ["World's Best Pastry Chef 2024", "Relais Desserts Member", "Prix Culinaire Le Dîner"],
    origin: "Paris, France",
    colorTheme: "ruby",
  },
  {
    id: "4",
    name: "Sofia Chen",
    title: "Master Mixologist & Beverage Director",
    portrait: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&q=80",
    abstractArt: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    bio: "A molecular mixology pioneer, Sofia transforms cocktails into multisensory experiences using cutting-edge techniques.",
    philosophy: "A great cocktail doesn't just taste exceptional—it tells a story, creates theater, and completes the culinary narrative.",
    signatureDishes: ["Ember & Ice", "Nebula Noir", "Liquid Artistry"],
    awards: ["World's Best Bartender 2023", "Tales of the Cocktail Innovator Award", "50 Best Bars #3"],
    origin: "Shanghai, China",
    colorTheme: "amethyst",
  },
];
