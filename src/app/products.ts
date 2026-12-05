export type ProductColorVariant = {
  name: string;
  swatch: string;
  image: string;
  galleryImages?: string[];
};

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
  image?: string;
  colorVariants?: ProductColorVariant[];
  specifications?: { label: string; value: string }[];
  additionalInfo?: string;
  showInCatalog?: boolean;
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
  {
    id: 5,
    slug: "scooter-eletrica-x12-1000w",
    name: "Scooter elétrica X12 1000W",
    category: "Premium",
    description: "Potência, estabilidade e conforto para os trajetos do dia a dia.",
    power: "1000 W",
    range: "Até 40 km",
    speed: "32 km/h",
    price: "R$ 2.000",
    color: "#252d26",
    surface: "#ffffff",
    image: "/imagens-produtos/scooter-eletrica-x12-1000w/x12-preta.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Preta",
        swatch: "#242629",
        image: "/imagens-produtos/scooter-eletrica-x12-1000w/x12-preta.jpg",
      },
      {
        name: "Branca com banco marrom",
        swatch: "linear-gradient(135deg, #f3f2ef 55%, #98664f 56%)",
        image:
          "/imagens-produtos/scooter-eletrica-x12-1000w/x12-branca-banco-marrom.jpg",
      },
      {
        name: "Azul tricolor",
        swatch: "linear-gradient(135deg, #064bb0 0 52%, #fff 52% 72%, #d32037 72%)",
        image:
          "/imagens-produtos/scooter-eletrica-x12-1000w/x12-azul-tricolor.jpg",
      },
      {
        name: "Vermelha",
        swatch: "#b31f2a",
        image: "/imagens-produtos/scooter-eletrica-x12-1000w/x12-vermelha.jpg",
      },
      {
        name: "Azul",
        swatch: "#0757bd",
        image: "/imagens-produtos/scooter-eletrica-x12-1000w/x12-azul.jpg",
      },
      {
        name: "Preta com banco marrom",
        swatch: "linear-gradient(135deg, #242629 55%, #98664f 56%)",
        image:
          "/imagens-produtos/scooter-eletrica-x12-1000w/x12-preta-banco-marrom.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "1000 W" },
      { label: "Bateria", value: "Lítio 60 V" },
      { label: "Alarme de fábrica", value: "Sim" },
      { label: "Suporte de peso", value: "180 kg" },
      { label: "Velocidade máxima", value: "32 km/h" },
      { label: "Autonomia por carga", value: "Até 40 km" },
      { label: "Painel", value: "Digital" },
      { label: "Rodas", value: "225.40-10" },
      { label: "Amortecedor dianteiro", value: "Hidráulico" },
      { label: "Amortecedor traseiro", value: "Sim" },
      { label: "Freios", value: "Disco hidráulico" },
    ],
    additionalInfo:
      "Modelo autopropelido. Não precisa de CNH nem de emplacamento.",
  },
  {
    id: 6,
    slug: "scooter-eletrica-giga-1000w",
    name: "Scooter elétrica GIGA 1000W",
    category: "Premium",
    description: "Potência, recursos inteligentes e autonomia para seus trajetos.",
    power: "1000 W",
    range: "40 a 60 km",
    speed: "32 km/h",
    price: "R$ 4.000",
    color: "#555c55",
    surface: "#ffffff",
    image: "/imagens-produtos/scooter-eletrica-giga-1000w/giga-preta.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Preta",
        swatch: "#242629",
        image: "/imagens-produtos/scooter-eletrica-giga-1000w/giga-preta.jpg",
      },
      {
        name: "Azul",
        swatch: "#1457b7",
        image: "/imagens-produtos/scooter-eletrica-giga-1000w/giga-azul.jpg",
      },
      {
        name: "Branca",
        swatch: "#f1f0eb",
        image: "/imagens-produtos/scooter-eletrica-giga-1000w/giga-branca.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "1000 W" },
      { label: "Bateria", value: "Lítio 60 V" },
      { label: "Velocidade máxima", value: "32 km/h" },
      { label: "Freios", value: "Disco dianteiro e traseiro" },
      { label: "Sistema de alarme", value: "Sim" },
      { label: "Sistema de ré", value: "Sim" },
      { label: "Farol", value: "Full LED" },
      { label: "Painel", value: "LED" },
      { label: "Cartão NFC", value: "Sim" },
      { label: "Pulseira NFC", value: "Sim" },
      { label: "Entrada USB", value: "Para carregar o celular" },
      { label: "Autonomia por carga", value: "40 a 60 km" },
    ],
  },
  {
    id: 7,
    slug: "scooter-eletrica-x11-1000w",
    name: "SCOOTER X11 1000W",
    category: "Premium",
    description: "Visual robusto para acompanhar seus trajetos pela cidade.",
    power: "1000 W",
    range: "40 a 60 km",
    speed: "32 km/h",
    price: "R$ 5.000",
    color: "#1457b7",
    surface: "#ffffff",
    image: "/imagens-produtos/scooter-eletrica-x11-1000w/x11-azul.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Azul",
        swatch: "#1457b7",
        image: "/imagens-produtos/scooter-eletrica-x11-1000w/x11-azul.jpg",
      },
      {
        name: "Vermelha",
        swatch: "#b31f2a",
        image: "/imagens-produtos/scooter-eletrica-x11-1000w/x11-vermelha.jpg",
      },
      {
        name: "Preta",
        swatch: "#242629",
        image: "/imagens-produtos/scooter-eletrica-x11-1000w/x11-preta.jpg",
      },
      {
        name: "Preta com banco marrom",
        swatch: "linear-gradient(135deg, #242629 55%, #98664f 56%)",
        image:
          "/imagens-produtos/scooter-eletrica-x11-1000w/x11-preta-banco-marrom.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "1000 W" },
      { label: "Bateria", value: "Lítio 60 V" },
      { label: "Velocidade máxima", value: "32 km/h" },
      { label: "Freios", value: "Disco dianteiro e traseiro" },
      { label: "Sistema de alarme", value: "Sim" },
      { label: "Farol", value: "Full LED" },
      { label: "Painel", value: "LED" },
      { label: "Autonomia por carga", value: "40 a 60 km" },
    ],
  },
  {
    id: 8,
    slug: "scooter-eletrica-jet-1000w",
    name: "Scooter elétrica Jet 1000W",
    category: "Premium",
    description:
      "Potência de 1000 W, bateria de lítio 60 V e recursos para mais praticidade no dia a dia.",
    power: "1000 W",
    range: "40 a 60 km",
    speed: "32 km/h",
    price: "R$ 2.000",
    color: "#555c55",
    surface: "#ffffff",
    image:
      "/imagens-produtos/scooter-eletrica-jet-1000w/jet-azul-lateral.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Azul",
        swatch: "#1457b7",
        image:
          "/imagens-produtos/scooter-eletrica-jet-1000w/jet-azul-lateral.jpg",
        galleryImages: [
          "/imagens-produtos/scooter-eletrica-jet-1000w/jet-azul-lateral.jpg",
          "/imagens-produtos/scooter-eletrica-jet-1000w/jet-azul-detalhe-traseira.jpg",
          "/imagens-produtos/scooter-eletrica-jet-1000w/jet-azul-bateria.jpg",
        ],
      },
      {
        name: "Preta",
        swatch: "#242629",
        image:
          "/imagens-produtos/scooter-eletrica-jet-1000w/jet-preta-lateral.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "1000 W" },
      { label: "Bateria", value: "Lítio 60 V" },
      { label: "Velocidade máxima", value: "32 km/h" },
      { label: "Freios", value: "Disco dianteiro e traseiro" },
      { label: "Sistema de alarme", value: "Sim" },
      { label: "Sistema de ré", value: "Sim" },
      { label: "Farol", value: "Full LED" },
      { label: "Painel", value: "LED" },
      { label: "Cartão NFC", value: "Sim" },
      { label: "Pulseira NFC", value: "Sim" },
      { label: "Entrada USB", value: "Para carregar o celular" },
      { label: "Autonomia por carga", value: "40 a 60 km" },
    ],
  },
  {
    id: 9,
    slug: "triciclo-eletrico-big-tri-1000w",
    name: "Triciclo elétrico BIG TRI 1000W",
    category: "Compactas",
    description:
      "Triciclo elétrico com espaço para até 3 pessoas, baú e bateria de lítio 60 V 20 Ah.",
    power: "1000 W",
    range: "A consultar",
    speed: "A consultar",
    price: "R$ 7.000",
    color: "#242629",
    surface: "#e5e9df",
    image:
      "/imagens-produtos/triciclo-eletrico-big-tri-1000w/big-tri-preto-banco-bege.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Preto com banco bege",
        swatch: "linear-gradient(135deg, #242629 0 57%, #e8ddc1 57%)",
        image:
          "/imagens-produtos/triciclo-eletrico-big-tri-1000w/big-tri-preto-banco-bege.jpg",
      },
      {
        name: "Cinza com banco marrom",
        swatch: "linear-gradient(135deg, #9aa1a4 0 57%, #98664f 57%)",
        image:
          "/imagens-produtos/triciclo-eletrico-big-tri-1000w/big-tri-cinza-banco-marrom.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "1000 W" },
      { label: "Bateria", value: "Lítio 60 V 20 Ah" },
      { label: "Carregador", value: "Bivolt, incluso" },
      { label: "Capacidade", value: "Até 3 pessoas" },
      { label: "Rodas", value: "10'' de liga leve" },
      { label: "Pneu", value: "10'' 3.00" },
      { label: "Cadeirinha de criança", value: "Sim" },
      { label: "Carga máxima", value: "180 kg" },
      { label: "Acelerador", value: "De punho" },
      { label: "Baú", value: "Sim" },
      { label: "Setas, farol e buzina", value: "Sim" },
      { label: "Seletor de velocidade", value: "Sim" },
      { label: "Tempo estimado de carga", value: "5 a 6 horas" },
      { label: "Alarme antifurto", value: "Trava as rodas ao disparar" },
      { label: "Painel", value: "Digital" },
      { label: "Marcha ré", value: "Sim" },
      { label: "Velocidade máxima", value: "A consultar" },
      { label: "Autonomia por carga", value: "A consultar" },
      { label: "Retrovisores", value: "Sim" },
      { label: "Trava de guidão", value: "Sim" },
    ],
  },
  {
    id: 10,
    slug: "scooter-eletrica-yoo-y200-350w",
    name: "YOO Y200 350W",
    category: "Urbanas",
    description:
      "Scooter elétrica de 350 W, autonomia de 25 a 30 km por carga e cesta dianteira.",
    power: "350 W",
    range: "25 a 30 km",
    speed: "A consultar",
    price: "R$ 2.500",
    color: "#242629",
    surface: "#e5e9df",
    image:
      "/imagens-produtos/scooter-eletrica-yoo-y200-350w/yoo-y200-preta-faixa-laranja.jpg",
    showInCatalog: true,
    colorVariants: [
      {
        name: "Preta com detalhe laranja",
        swatch: "linear-gradient(135deg, #242629 0 58%, #f28a13 58%)",
        image:
          "/imagens-produtos/scooter-eletrica-yoo-y200-350w/yoo-y200-preta-faixa-laranja.jpg",
      },
      {
        name: "Preta com detalhe azul",
        swatch: "linear-gradient(135deg, #242629 0 58%, #32dfe3 58%)",
        image:
          "/imagens-produtos/scooter-eletrica-yoo-y200-350w/yoo-y200-preta-faixa-azul.jpg",
      },
      {
        name: "Preta com detalhe vermelho",
        swatch: "linear-gradient(135deg, #242629 0 58%, #ef3c45 58%)",
        image:
          "/imagens-produtos/scooter-eletrica-yoo-y200-350w/yoo-y200-preta-faixa-vermelha.jpg",
      },
      {
        name: "Preta com detalhe amarelo",
        swatch: "linear-gradient(135deg, #242629 0 58%, #e9df11 58%)",
        image:
          "/imagens-produtos/scooter-eletrica-yoo-y200-350w/yoo-y200-preta-faixa-amarela.jpg",
      },
    ],
    specifications: [
      { label: "Potência", value: "350 W" },
      { label: "Carregador", value: "Bivolt" },
      { label: "Iluminação", value: "LED" },
      { label: "Velocidade máxima", value: "A consultar" },
      { label: "Autonomia por carga", value: "25 a 30 km" },
      { label: "Chave reserva", value: "Sim" },
      { label: "Painel", value: "LED" },
      { label: "Cesta dianteira", value: "Sim" },
    ],
  },
];

export const categories = ["Todas", "Urbanas", "Premium", "Compactas"] as const;
