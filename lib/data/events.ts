export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  colorTheme: "ruby" | "sapphire" | "gold" | "emerald" | "amethyst";
  image: string;
  chef?: string;
  limited?: number;
}

export const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "Midnight Tasting Menu Launch",
    description: "Experience our revolutionary 12-course midnight menu, featuring dishes inspired by lunar cycles",
    date: new Date("2025-11-15T23:00:00"),
    colorTheme: "ruby",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    chef: "Chef Alexandre Laurent",
    limited: 30,
  },
  {
    id: "2",
    title: "Molecular Cocktail Masterclass",
    description: "Learn the art of molecular mixology with Master Mixologist Sofia Chen",
    date: new Date("2025-11-20T19:00:00"),
    colorTheme: "sapphire",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
    chef: "Sofia Chen",
    limited: 20,
  },
  {
    id: "3",
    title: "Gold Leaf Gala Evening",
    description: "An opulent celebration featuring 24k gold-adorned dishes and rare vintage wines",
    date: new Date("2025-11-25T20:00:00"),
    colorTheme: "gold",
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80",
    chef: "Chef Isabelle Moreau",
    limited: 40,
  },
  {
    id: "4",
    title: "Farm-to-Gallery Spring Collection",
    description: "Seasonal menu launch celebrating the finest spring ingredients from our partner farms",
    date: new Date("2025-12-01T18:30:00"),
    colorTheme: "emerald",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    limited: 50,
  },
];
