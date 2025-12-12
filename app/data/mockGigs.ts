import { Gig } from "@/components/GigCard";

export const MOCK_GIGS_POPULAR: Gig[] = [
  { id: "1", title: "Logo pro minimalista en 24h", seller: "dsgn_maria", rating: 4.9, reviews: 312, price: 45, thumbnail: "https://images.unsplash.com/photo-1623577990564-1a8c1c2c2ca9?q=80&w=1200&auto=format&fit=crop", tag: "Best Seller" },
  { id: "2", title: "Landing Page moderna en React", seller: "edson_dev", rating: 5.0, reviews: 121, price: 250, thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" },
  { id: "3", title: "Edición de video corto para ads", seller: "video_mark", rating: 4.8, reviews: 89, price: 60, thumbnail: "https://images.unsplash.com/photo-1512446816042-444d641267d4?q=80&w=1200&auto=format&fit=crop" },
];

const MOCK_GIGS_AI: Gig[] = [
  { id: "4", title: "Automatiza tus flujos con IA", seller: "automation_guy", rating: 4.9, reviews: 67, price: 190, thumbnail: "https://images.unsplash.com/photo-1555255707-c07966088b7b?q=80&w=1200&auto=format&fit=crop", tag: "Trending" },
  { id: "5", title: "Chatbot para tu web (OpenAI)", seller: "bot_factory", rating: 5.0, reviews: 33, price: 280, thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop" },
];


export const ALL_GIGS: Gig[] = [...MOCK_GIGS_POPULAR, ...MOCK_GIGS_AI];

export const CATEGORIES = [
  "Diseño de logos",
  "Artistas de IA",
  "Animación de logos",
  "Marketing digital",
  "Desarrollo web",
  "Traducción",
];

export default function MockGigs(){}