export interface MenuItem {
  id: string;
  name: string;
  category: "masterpiece" | "seasonal" | "cocktail" | "dessert" | "wine";
  description: string;
  price: number;
  image: string;
  chef: string;
  ingredients: string[];
  allergens?: string[];
  pairings?: string[];
  tasteProfile?: {
    sweet: number;
    savory: number;
    umami: number;
    spicy: number;
    acidic: number;
  };
  colorTheme: "ruby" | "sapphire" | "gold" | "emerald" | "amethyst";
}

export const menuCategories = {
  masterpiece: "Masterpieces",
  seasonal: "New Exhibition",
  cocktail: "Crafted Cocktails",
  dessert: "Edible Canvases",
  wine: "The Palette",
};

export const menuItems: MenuItem[] = [
  // Masterpieces
  {
    id: "m1",
    name: "Celestial Tartare",
    category: "masterpiece",
    description: "A symphony of wagyu beef adorned with edible gold and caviar pearls",
    price: 95,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    chef: "Chef Alexandre Laurent",
    ingredients: ["Wagyu Beef", "Oscietra Caviar", "Edible Gold", "Black Garlic", "Yuzu"],
    allergens: ["Fish"],
    pairings: ["2015 Château Margaux", "Sake Dassai 23"],
    tasteProfile: { sweet: 2, savory: 9, umami: 10, spicy: 1, acidic: 3 },
    colorTheme: "gold",
  },
  {
    id: "m2",
    name: "Ocean's Whisper",
    category: "masterpiece",
    description: "Delicate sea bass with microgreens and saffron foam",
    price: 78,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    chef: "Chef Hiroshi Tanaka",
    ingredients: ["Chilean Sea Bass", "Saffron", "Microgreens", "Lemon Confit"],
    allergens: ["Fish"],
    pairings: ["Puligny-Montrachet", "Champagne Dom Pérignon"],
    tasteProfile: { sweet: 3, savory: 8, umami: 7, spicy: 2, acidic: 6 },
    colorTheme: "sapphire",
  },

  // Seasonal
  {
    id: "s1",
    name: "Autumn Rhapsody",
    category: "seasonal",
    description: "Roasted pumpkin with truffle emulsion and crispy sage",
    price: 68,
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80",
    chef: "Chef Alexandre Laurent",
    ingredients: ["Organic Pumpkin", "Black Truffle", "Sage", "Hazelnuts"],
    allergens: ["Nuts"],
    pairings: ["Pinot Noir", "Viognier"],
    tasteProfile: { sweet: 6, savory: 8, umami: 7, spicy: 2, acidic: 3 },
    colorTheme: "emerald",
  },
  {
    id: "s2",
    name: "Spring Awakening",
    category: "seasonal",
    description: "Young asparagus with morel mushrooms and herb butter",
    price: 58,
    image: "https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=800&q=80",
    chef: "Chef Alexandre Laurent",
    ingredients: ["White Asparagus", "Morel Mushrooms", "Herb Butter", "Edible Flowers"],
    pairings: ["Sauvignon Blanc", "Chablis"],
    tasteProfile: { sweet: 4, savory: 7, umami: 8, spicy: 1, acidic: 5 },
    colorTheme: "emerald",
  },

  // Cocktails
  {
    id: "c1",
    name: "Ember & Ice",
    category: "cocktail",
    description: "Smoked bourbon with liquid nitrogen ice sphere",
    price: 28,
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    chef: "Master Mixologist Sofia Chen",
    ingredients: ["Smoked Bourbon", "Maple Syrup", "Bitters", "Orange Peel", "Liquid Nitrogen"],
    tasteProfile: { sweet: 5, savory: 3, umami: 2, spicy: 7, acidic: 4 },
    colorTheme: "ruby",
  },
  {
    id: "c2",
    name: "Nebula Noir",
    category: "cocktail",
    description: "Activated charcoal gin with violet essence and star anise",
    price: 26,
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
    chef: "Master Mixologist Sofia Chen",
    ingredients: ["Charcoal-Infused Gin", "Violet Liqueur", "Star Anise", "Elderflower"],
    tasteProfile: { sweet: 4, savory: 2, umami: 1, spicy: 6, acidic: 7 },
    colorTheme: "amethyst",
  },

  // Desserts
  {
    id: "d1",
    name: "Architectural Chocolate",
    category: "dessert",
    description: "Geometric chocolate sculpture with gold leaf and raspberry coulis",
    price: 32,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    chef: "Chef Isabelle Moreau",
    ingredients: ["70% Dark Chocolate", "24k Gold Leaf", "Raspberry", "Vanilla Bean"],
    allergens: ["Dairy"],
    tasteProfile: { sweet: 8, savory: 1, umami: 2, spicy: 0, acidic: 4 },
    colorTheme: "ruby",
  },
  {
    id: "d2",
    name: "Rose Garden Soufflé",
    category: "dessert",
    description: "Light-as-air rose petal soufflé with pistachio ice cream",
    price: 28,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
    chef: "Chef Isabelle Moreau",
    ingredients: ["Rose Petals", "Pistachio", "Vanilla", "Egg Whites"],
    allergens: ["Eggs", "Nuts", "Dairy"],
    tasteProfile: { sweet: 9, savory: 0, umami: 1, spicy: 0, acidic: 2 },
    colorTheme: "amethyst",
  },

  // Wines
  {
    id: "w1",
    name: "Château Margaux 2015",
    category: "wine",
    description: "First Growth Bordeaux with notes of cassis and cedar",
    price: 850,
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    chef: "Sommelier Pierre Dubois",
    ingredients: ["Cabernet Sauvignon", "Merlot", "Petit Verdot"],
    colorTheme: "gold",
  },
  {
    id: "w2",
    name: "Dom Pérignon 2012",
    category: "wine",
    description: "Vintage champagne with brioche and citrus notes",
    price: 450,
    image: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80",
    chef: "Sommelier Pierre Dubois",
    ingredients: ["Chardonnay", "Pinot Noir"],
    colorTheme: "gold",
  },
];
