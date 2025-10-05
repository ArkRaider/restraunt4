export interface GalleryItem {
  id: string;
  title: string;
  category: "dish" | "cocktail" | "interior" | "chef";
  image: string;
  description: string;
  chef?: string;
  tasteProfile?: {
    sweet: number;
    savory: number;
    umami: number;
    spicy: number;
    acidic: number;
  };
  ingredients?: string[];
  pairings?: string[];
  story?: string;
  videoUrl?: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Celestial Tartare",
    category: "dish",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    description: "A symphony of wagyu beef adorned with edible gold and caviar pearls",
    chef: "Chef Alexandre Laurent",
    tasteProfile: {
      sweet: 2,
      savory: 9,
      umami: 10,
      spicy: 1,
      acidic: 3,
    },
    ingredients: ["Wagyu Beef", "Oscietra Caviar", "Edible Gold", "Black Garlic", "Yuzu"],
    pairings: ["2015 Château Margaux", "Sake Dassai 23"],
    story: "Inspired by the night sky over Kyoto, this dish represents the harmony between earth and cosmos.",
    videoUrl: "#",
  },
  {
    id: "2",
    title: "Ember & Ice",
    category: "cocktail",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    description: "Smoked bourbon with liquid nitrogen ice sphere",
    chef: "Master Mixologist Sofia Chen",
    tasteProfile: {
      sweet: 5,
      savory: 3,
      umami: 2,
      spicy: 7,
      acidic: 4,
    },
    ingredients: ["Smoked Bourbon", "Maple Syrup", "Bitters", "Orange Peel", "Liquid Nitrogen"],
    story: "A molecular take on the classic old fashioned, where fire meets frost in perfect equilibrium.",
  },
  {
    id: "3",
    title: "Ocean's Whisper",
    category: "dish",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    description: "Delicate sea bass with microgreens and saffron foam",
    chef: "Chef Hiroshi Tanaka",
    tasteProfile: {
      sweet: 3,
      savory: 8,
      umami: 7,
      spicy: 2,
      acidic: 6,
    },
    ingredients: ["Chilean Sea Bass", "Saffron", "Microgreens", "Lemon Confit", "Sea Asparagus"],
    pairings: ["Puligny-Montrachet", "Champagne Dom Pérignon"],
    story: "Each bite tells the story of Mediterranean shores and ancient spice routes.",
  },
  {
    id: "4",
    title: "The Gallery Space",
    category: "interior",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    description: "Our avant-garde dining hall where art comes alive",
    story: "Designed by renowned architect Marina Abramović, the space transforms throughout the evening.",
  },
  {
    id: "5",
    title: "Crimson Velvet",
    category: "dish",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&q=80",
    description: "Beetroot-cured salmon with rose petal reduction",
    chef: "Chef Alexandre Laurent",
    tasteProfile: {
      sweet: 6,
      savory: 7,
      umami: 6,
      spicy: 1,
      acidic: 5,
    },
    ingredients: ["Wild Salmon", "Beetroot", "Rose Petals", "Dill", "Crème Fraîche"],
    pairings: ["Rosé Champagne", "Pinot Noir"],
    story: "A love letter to spring gardens and morning dew.",
  },
  {
    id: "6",
    title: "Nebula Noir",
    category: "cocktail",
    image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80",
    description: "Activated charcoal gin with violet essence and star anise",
    chef: "Master Mixologist Sofia Chen",
    tasteProfile: {
      sweet: 4,
      savory: 2,
      umami: 1,
      spicy: 6,
      acidic: 7,
    },
    ingredients: ["Charcoal-Infused Gin", "Violet Liqueur", "Star Anise", "Elderflower", "Edible Glitter"],
    story: "Inspired by the mysteries of deep space and cosmic wonder.",
  },
  {
    id: "7",
    title: "Golden Heritage",
    category: "dish",
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80",
    description: "24k gold-dusted foie gras with fig compote",
    chef: "Chef Isabelle Moreau",
    tasteProfile: {
      sweet: 8,
      savory: 9,
      umami: 10,
      spicy: 0,
      acidic: 4,
    },
    ingredients: ["Duck Foie Gras", "Mission Figs", "24k Gold Leaf", "Port Wine", "Brioche"],
    pairings: ["Sauternes", "Vintage Port"],
    story: "A tribute to classical French cuisine reimagined for the modern palate.",
  },
  {
    id: "8",
    title: "Chef Alexandre",
    category: "chef",
    image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80",
    description: "Executive Chef & Culinary Director",
    story: "3 Michelin stars. Trained under Alain Ducasse. Pioneer of neo-gastronomy.",
  },
];
