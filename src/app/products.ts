export type Product = {
  id: number;
  slug: string;
  name: string;
  category: "Urbanas" | "Premium" | "Compactas";
  description: string;
  power: string;
  range: string;
  speed: string;
  price: string;
  oldPrice?: string;
  badge?: string;
  color: string;
  surface: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "cb-city-350",
    name: "CB City 350",
    category: "Urbanas",
    description: "Leve, prática e pronta para a rotina.",
    power: "350 W",
    range: "Até 35 km",
    speed: "25 km/h",
    price: "R$ 3.490",
    oldPrice: "R$ 3.990",
    badge: "Mais vendido",
    color: "#b8d85c",
    surface: "#edf0e3",
  },
  {
    id: 2,
    slug: "cb-urban-pro",
    name: "CB Urban Pro",
    category: "Premium",
    description: "Mais potência para ir além todos os dias.",
    power: "500 W",
    range: "Até 50 km",
    speed: "32 km/h",
    price: "R$ 5.890",
    color: "#252d26",
    surface: "#e9e9e5",
  },
  {
    id: 3,
    slug: "cb-mini-go",
    name: "CB Mini Go",
    category: "Compactas",
    description: "Seu espaço na cidade, sem ocupar espaço.",
    power: "250 W",
    range: "Até 25 km",
    speed: "20 km/h",
    price: "R$ 2.790",
    color: "#d88958",
    surface: "#f1e9e0",
  },
  {
    id: 4,
    slug: "cb-tour-600",
    name: "CB Tour 600",
    category: "Premium",
    description: "Conforto e autonomia para trajetos maiores.",
    power: "600 W",
    range: "Até 60 km",
    speed: "32 km/h",
    price: "R$ 7.290",
    color: "#6d8476",
    surface: "#e6ebe7",
  },
];

export const categories = ["Todas", "Urbanas", "Premium", "Compactas"] as const;
