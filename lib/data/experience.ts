export interface ExperienceSlide {
  id: string;
  image: string;
  title: string;
  description: string;
  category: "dish" | "process" | "ambiance" | "detail";
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
  image?: string;
}

export const experienceSlides: ExperienceSlide[] = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
    title: "Artisan Craftsmanship",
    description: "Every dish begins with the finest ingredients, sourced from artisan producers around the world",
    category: "process",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80",
    title: "Molecular Gastronomy",
    description: "Science meets art in our state-of-the-art culinary laboratory",
    category: "process",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80",
    title: "The Perfect Plating",
    description: "Each presentation is a carefully choreographed visual symphony",
    category: "detail",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1200&q=80",
    title: "Theatrical Ambiance",
    description: "Dining surrounded by contemporary art installations and dynamic lighting",
    category: "ambiance",
  },
  {
    id: "5",
    image: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=1200&q=80",
    title: "Chef's Mastery",
    description: "Watch our master chefs at work in the open kitchen theater",
    category: "process",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Gordon Ramsay",
    title: "Michelin Star Chef",
    quote: "Lumière Noir is not just a restaurant—it's a revolution. Every bite challenges what you thought you knew about food.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
  {
    id: "2",
    name: "Sophia Laurent",
    title: "Food Critic, The New York Times",
    quote: "A transcendent experience where culinary artistry reaches unprecedented heights. This is the future of fine dining.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  },
  {
    id: "3",
    name: "Marcus Chen",
    title: "Celebrity Chef & TV Host",
    quote: "I've dined at the world's best restaurants. Lumière Noir stands alone in its category—a true masterpiece.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
  },
  {
    id: "4",
    name: "Isabella Rossi",
    title: "Culinary Director, Vogue",
    quote: "More than a meal, it's an immersive art exhibition that engages all your senses. Absolutely extraordinary.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
  },
  {
    id: "5",
    name: "Thomas Keller",
    title: "Chef Patron, The French Laundry",
    quote: "What they've achieved here redefines excellence. A benchmark for the entire industry.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
  },
];
