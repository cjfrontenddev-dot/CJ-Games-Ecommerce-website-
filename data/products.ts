export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  category: "games" | "consoles" | "controllers" | "psvr2" | "audio"
  image: string
  images?: string[]
  badge?: "Best Seller" | "New" | "Limited Stock" | "Sale"
  rating: number
  reviews: number
  inStock: boolean
  specs?: Record<string, string>
  compatibility?: string[]
}

export const products: Product[] = [
  // Consoles
  {
    id: "ps5-console",
    name: "PlayStation 5 – Red Dead Redemption II Edition (Limited Red–Black Variant)",
    description:
      "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers and 3D Audio.",
    price: 49990,
    category: "consoles",
    image:
      "/Cate1.png",
    images: [
      "/Cate1_1.png",
      "/Cate1.png",
    ],
    badge: "Best Seller",
    rating: 4.9,
    reviews: 2847,
    inStock: true,
    specs: {
      CPU: "AMD Zen 2 8-core",
      GPU: "10.28 TFLOPs, 36 CUs",
      RAM: "16GB GDDR6",
      Storage: "825GB SSD",
      Resolution: "Up to 8K",
    },
    compatibility: ["PS5 Games", "PS4 Games"],
  },
  {
    id: "ps5-digital",
    name: "PS5 WWE Red–Blue Limited Edition",
    description:
      "All the power of PS5 in a sleek digital edition. No disc drive means a slimmer console design.",
    price: 39990,
    category: "consoles",
    image:
      "/Cate2.png",
    badge: "New",
    rating: 4.8,
    reviews: 1923,
    inStock: true,
    specs: {
      CPU: "AMD Zen 2 8-core",
      GPU: "10.28 TFLOPs, 36 CUs",
      RAM: "16GB GDDR6",
      Storage: "825GB SSD",
    },
  },
  {
    id: "ps5-pro",
    name: "PlayStation 5 Pro",
    description:
      "The most powerful PlayStation ever. Enhanced GPU, AI-powered upscaling, and 2TB storage for the ultimate gaming experience.",
    price: 69990,
    category: "consoles",
    image:
      "/Cate3.png",
    badge: "New",
    rating: 5.0,
    reviews: 456,
    inStock: true,
    specs: {
      CPU: "AMD Zen 2 8-core Enhanced",
      GPU: "16.7 TFLOPs",
      RAM: "16GB GDDR6",
      Storage: "2TB SSD",
      Resolution: "Up to 8K",
    },
  },

  // Games
  {
    id: "god-of-war-ragnarok",
    name: "God of War Ragnarok",
    description:
      "Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go.",
    price: 4999,
    originalPrice: 5999,
    category: "games",
    image:
      "/asset1.jpg",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 8432,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
  id: "wwe-2k25",
  name: "WWE 2K25",
  description:
    "Step into the ring with enhanced gameplay, expanded rosters, and next-level WWE presentation.",
  price: 4499,
  category: "games",
  image: "/asset6.jpg",
  rating: 4.5,
  reviews: 2870,
  inStock: true,
  compatibility: ["PS5", "PS4", "Xbox Series X|S", "Xbox One"],
},
  {
    id: "spiderman-2",
    name: "Marvel's Spider-Man 2",
    description:
      "Spider-Men Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask.",
    price: 5499,
    category: "games",
    image:
      "/asset2.jpeg",
    badge: "New",
    rating: 4.8,
    reviews: 5621,
    inStock: true,
    compatibility: ["PS5"],
  },
  {
  id: "ebola-village",
  name: "Ebola Village",
  description:
    "Survive a mysterious viral outbreak in a remote village. Scavenge, strategize, and uncover the secrets behind the epidemic in this tense survival horror experience.",
  price: 3999,
  category: "games",
  image: "/asset16.png",
  rating: 4.3,
  reviews: 680,
  inStock: true,
  compatibility: ["PS5", "PS4", "Xbox Series X|S", "Xbox One", "PC"],
},
  {
    id: "horizon-forbidden-west",
    name: "Horizon Forbidden West",
    description:
      "Join Aloy as she braves the Forbidden West, a majestic but dangerous frontier that conceals mysterious new threats.",
    price: 3999,
    originalPrice: 4999,
    category: "games",
    image:
      "/asset3.jpg",
    badge: "Sale",
    rating: 4.7,
    reviews: 6234,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "the-last-of-us-2",
    name: "The Last of Us Part II",
    description:
      "Five years after their dangerous journey, Ellie and Joel have settled in Jackson, Wyoming.",
    price: 2999,
    originalPrice: 3999,
    category: "games",
    image:
      "/asset4.jpg",
    badge: "Sale",
    rating: 4.8,
    reviews: 12453,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "gran-turismo-7",
    name: "Gran Turismo 7",
    description:
      "Whether you're a competitive or casual racer, collector, tuner, or photo artist, find your line.",
    price: 4499,
    category: "games",
    image:
      "/asset5.jpg",
    rating: 4.6,
    reviews: 3421,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "demons-souls",
    name: "Demon's Souls",
    description:
      "From BLUEPOINT GAMES comes a remake of the PlayStation classic, Demon's Souls.",
    price: 4999,
    category: "games",
    image:
      "/asset7.jpg",
    rating: 4.7,
    reviews: 2876,
    inStock: true,
    compatibility: ["PS5"],
  },
 {
  id: "gta-5",
  name: "Grand Theft Auto V",
  description:
    "Experience the epic open-world action of Los Santos with thrilling missions, heists, and GTA Online.",
  price: 2999,
  category: "games",
  image: "/asset8.jpg",
  rating: 4.8,
  reviews: 125000,
  inStock: true,
  compatibility: ["PS5", "PS4", "Xbox Series X|S", "Xbox One", "PC"],
},
  {
    id: "ghost-of-tsushima",
    name: "Ghost of Tsushima",
    description:
      "Rise as a samurai warrior and master the way of the ghost in feudal Japan.",
    price: 3499,
    originalPrice: 4499,
    category: "games",
    image:
      "/asset9.jpg",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 8765,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "bloodborne",
    name: "Bloodborne",
    description:
      "FromSoftware's challenging action RPG set in a gothic, Lovecraftian world.",
    price: 2999,
    originalPrice: 3999,
    category: "games",
    image:
      "/asset10.jpg",
    badge: "Sale",
    rating: 4.6,
    reviews: 6543,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "elden-ring",
    name: "Elden Ring",
    description:
      "The new fantasy action RPG from FromSoftware, creators of Dark Souls.",
    price: 4999,
    category: "games",
    image:
      "/asset11.jpg",
    badge: "New",
    rating: 4.8,
    reviews: 9876,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "final-fantasy-vii-remake",
    name: "Final Fantasy VII Remake",
    description:
      "A spectacular reimagining of the original Final Fantasy VII with stunning graphics and gameplay.",
    price: 4499,
    originalPrice: 5499,
    category: "games",
    image:
      "/asset12.jpg",
    badge: "Sale",
    rating: 4.7,
    reviews: 7654,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "resident-evil-village",
    name: "Resident Evil Village",
    description:
      "Experience survival horror like never before in this terrifying first-person adventure.",
    price: 3999,
    originalPrice: 4999,
    category: "games",
    image:
      "/asset13.jpg",
    badge: "Sale",
    rating: 4.5,
    reviews: 4321,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
    id: "cyberpunk-2077",
    name: "Cyberpunk 2077",
    description:
      "Enter the dark future of Night City in this open-world RPG from CD Projekt RED.",
    price: 3499,
    originalPrice: 4499,
    category: "games",
    image:
      "/asset14.jpg",
    badge: "Sale",
    rating: 4.4,
    reviews: 8765,
    inStock: true,
    compatibility: ["PS5", "PS4"],
  },
  {
  id: "red-dead-redemption-2",
  name: "Red Dead Redemption 2",
  description:
    "An epic tale of life in America unforgiving heartland, featuring a vast open world and immersive storytelling.",
  price: 2999,
  category: "games",
  image: "/asset15.jpg",
  rating: 4.9,
  reviews: 98000,
  inStock: true,
  compatibility: ["PS5", "PS4", "Xbox Series X|S", "Xbox One", "PC"],
},

  // Controllers
  {
    id: "dualsense-white",
    name: "DualSense Wireless Controller - White",
    description:
      "Discover a deeper, highly immersive gaming experience with the innovative PS5 controller.",
    price: 5990,
    category: "controllers",
    image:
      "/con1.jpg",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 4532,
    inStock: true,
    specs: {
      Connectivity: "Bluetooth 5.1, USB-C",
      Battery: "Up to 12 hours",
      Features: "Haptic Feedback, Adaptive Triggers",
    },
    compatibility: ["PS5", "PC"],
  },
  {
    id: "dualsense-midnight-black",
    name: "DualSense Wireless Controller - Midnight Black",
    description:
      "Experience the power of gaming with the sleek midnight black DualSense controller.",
    price: 5990,
    category: "controllers",
    image:
      "/con2.jpg",
    rating: 4.9,
    reviews: 3876,
    inStock: true,
    compatibility: ["PS5", "PC"],
  },
  {
  id: "dualsense-military-edition",
  name: "DualSense Wireless Controller - Military Edition",
  description:
    "A rugged military-inspired design combined with the innovative features of the DualSense controller.",
  price: 6490,
  category: "controllers",
  image:
    "/con3.jpg",
  rating: 4.7,
  reviews: 986,
  inStock: true,
  compatibility: ["PS5", "PC"],
},
  {
  id: "dualsense-spiderman-edition",
  name: "DualSense Wireless Controller - Spider-Man Edition",
  description:
    "Swing into action with a Spider-Man themed design, packed with the immersive features of the DualSense controller.",
  price: 6490,
  category: "controllers",
  image:
    "/con4.jpg",
  rating: 4.9,
  reviews: 1540,
  inStock: true,
  compatibility: ["PS5", "PC"],
},
{
  id: "dualsense-resident-evil-village-edition",
  name: "DualSense Wireless Controller - Resident Evil Village Edition",
  description:
    "A dark, gothic-inspired design celebrating Resident Evil Village, paired with the immersive features of the DualSense controller.",
  price: 6490,
  category: "controllers",
  image:
    "/con5.jpg",
  rating: 4.8,
  reviews: 1120,
  inStock: true,
  compatibility: ["PS5", "PC"],
},
{
  id: "dualsense-ghost-of-tsushima-edition",
  name: "DualSense Wireless Controller - Ghost of Tsushima Edition",
  description:
    "Inspired by the world of Ghost of Tsushima, this controller features an elegant samurai-themed design with immersive DualSense features.",
  price: 6490,
  category: "controllers",
  image:
    "/con6.jpg",
  rating: 4.9,
  reviews: 1680,
  inStock: true,
  compatibility: ["PS5", "PC"],
},
{
  id: "dualsense-gta-vi-edition",
  name: "DualSense Wireless Controller - GTA VI Edition",
  description:
    "Inspired by the vibrant world of GTA VI, featuring a bold neon-style design with the immersive features of the DualSense controller.",
  price: 6490,
  category: "controllers",
  image:
    "/con7.jpg",
  rating: 4.9,
  reviews: 2100,
  inStock: true,
  compatibility: ["PS5", "PC"],
},
{
  id: "dualsense-paris-football-edition",
  name: "DualSense Wireless Controller - Paris Football Edition",
  description:
    "Inspired by Paris football culture, featuring a sleek blue design with subtle red and white accents and immersive DualSense features.",
  price: 6490,
  category: "controllers",
  image:
    "/con8.jpg",
  rating: 4.8,
  reviews: 1345,
  inStock: true,
  compatibility: ["PS5", "PC"],
}
,
{
  id: "dualsense-brazil-football-edition",
  name: "DualSense Wireless Controller - Brazil Football Edition",
  description:
    "Inspired by Brazil’s iconic football heritage, featuring vibrant green and yellow accents with immersive DualSense features.",
  price: 6490,
  category: "controllers",
  image:
    "/con9.jpg",
  rating: 4.9,
  reviews: 1820,
  inStock: true,
  compatibility: ["PS5", "PC"],
}
,

  // PS VR2
  {
    id: "psvr2-headset",
    name: "PlayStation VR2",
    description:
      "Feel a new real with stunning 4K HDR visuals, ground-breaking controllers, and genre-defining games.",
    price: 54990,
    category: "psvr2",
    image:
      "/vr1.jpg",
    badge: "New",
    rating: 4.6,
    reviews: 1543,
    inStock: true,
    specs: {
      Display: "OLED 4K HDR",
      Resolution: "2000x2040 per eye",
      "Field of View": "110 degrees",
      "Refresh Rate": "90Hz, 120Hz",
    },
    compatibility: ["PS5"],
  },
  {
    id: "psvr2-horizon-bundle",
    name: "PlayStation VR2 Horizon Call of the Mountain Bundle",
    description:
      "Get the PS VR2 headset bundled with Horizon Call of the Mountain for an epic VR adventure.",
    price: 59990,
    category: "psvr2",
    image:
      "/vr2.jpg",
    badge: "Best Seller",
    rating: 4.7,
    reviews: 987,
    inStock: true,
    compatibility: ["PS5"],
  },
  {
    id: "psvr2-sense-controllers",
    name: "PlayStation VR2 Sense Controllers",
    description:
      "Replacement Sense controllers with haptic feedback and adaptive triggers for PS VR2.",
    price: 9990,
    category: "psvr2",
    image:
      "/vr3.jpg",
    rating: 4.5,
    reviews: 432,
    inStock: true,
    compatibility: ["PS VR2"],
  },

  // Audio
  {
    id: "pulse-3d-headset",
    name: "PULSE 3D Wireless Headset - White",
    description:
      "Enjoy a seamless, wireless experience with a refined design and fine-tuned 3D Audio.",
    price: 8490,
    category: "audio",
    image:
      "/head1.jpg",
    badge: "Best Seller",
    rating: 4.7,
    reviews: 3254,
    inStock: true,
    specs: {
      Type: "Over-ear Wireless",
      "Battery Life": "Up to 12 hours",
      Connectivity: "USB Wireless Adapter, 3.5mm",
      Features: "3D Audio, Dual Mic Noise Cancellation",
    },
    compatibility: ["PS5", "PS4", "PC"],
  },
  {
    id: "pulse-3d-midnight-black",
    name: "PULSE 3D Wireless Headset - Midnight Black",
    description:
      "The PULSE 3D wireless headset in sleek midnight black colorway.",
    price: 8490,
    category: "audio",
    image:
      "/head2.jpg",
    rating: 4.7,
    reviews: 2143,
    inStock: true,
    compatibility: ["PS5", "PS4", "PC"],
  },
  {
    id: "pulse-elite-headset",
    name: "PULSE Elite Wireless Headset",
    description:
      "Premium wireless gaming headset with planar magnetic drivers and lossless audio.",
    price: 12990,
    category: "audio",
    image:
      "/head3.jpg",
    badge: "New",
    rating: 4.8,
    reviews: 654,
    inStock: true,
    specs: {
      Type: "Over-ear Wireless",
      Drivers: "Planar Magnetic",
      "Battery Life": "Up to 30 hours",
      Features: "PlayStation Link, Bluetooth, AI Noise Rejection",
    },
    compatibility: ["PS5", "PS4", "PC", "Mobile"],
  },
  {
    id: "pulse-explore-earbuds",
    name: "PULSE Explore Wireless Earbuds",
    description:
      "True wireless earbuds with PlayStation Link technology for lossless audio gaming.",
    price: 18990,
    category: "audio",
    image:
      "/head4.jpg",
    badge: "New",
    rating: 4.5,
    reviews: 432,
    inStock: true,
    specs: {
      Type: "True Wireless Earbuds",
      "Battery Life": "Up to 5 hours (20 with case)",
      Features: "PlayStation Link, Bluetooth, AI Noise Rejection",
    },
    compatibility: ["PS5", "PS4", "PC", "Mobile"],
  },
]

export const categories = [
  {
    id: "consoles",
    name: "Consoles",
    description: "Next-gen gaming consoles",
    image:
      "/Cate3.png",
    href: "/consoles",
  },
  {
    id: "games",
    name: "Games",
    description: "Latest titles and classics",
    image:
      "/allgames.jpg",
    href: "/games",
  },
  {
    id: "controllers",
    name: "Controllers",
    description: "DualSense & accessories",
    image:
      "/con4.jpg",
    href: "/controllers",
  },
  {
    id: "psvr2",
    name: "PS VR2",
    description: "Virtual reality gaming",
    image:
      "/allvr.jpg",
    href: "/psvr2",
  },
  {
    id: "audio",
    name: "Audio",
    description: "Headsets & earbuds",
    image:
      "/allhead.jpg",
    href: "/audio",
  },
]

export const deals = [
  {
    id: "deal-1",
    title: "Mega Sale",
    description: "Up to 50% off on selected games",
    image:
      "/mega.jpg",
    href: "/games?sale=true",
  },
  {
    id: "deal-2",
    title: "Bundle & Save",
    description: "Get PS5 + Controller combo",
    image:
      "/deal2.jpg",
    href: "/consoles",
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.badge === "Best Seller" || p.badge === "New").slice(0, 8)
}

export function getDeals(): Product[] {
  return products.filter((p) => p.originalPrice !== undefined)
}
