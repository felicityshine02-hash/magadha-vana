export type ThemeId = "canopy" | "cacao" | "monsoon" | "honey";

export type Palette = {
  id: ThemeId;
  name: string;
  mood: string;
  description: string;
  route: string;
  swatches: string[];
  /** Archived palettes stay in the codebase but are never surfaced on the site. */
  archived?: boolean;
};

export const palettes: Palette[] = [
  {
    id: "canopy",
    name: "Canopy",
    mood: "Rooted & classic",
    description: "Deep forest green, brass and warm cream — the quiet luxury of an old-growth grove.",
    route: "/",
    swatches: ["#071b12", "#123527", "#8fbf7a", "#e3c178", "#f7f3e8"],
    archived: true,
  },
  {
    id: "cacao",
    name: "Cacao Grove",
    mood: "Warm & crafted",
    description: "Roasted cacao, terracotta and date-sugar cream — an editorial nod to the harvest.",
    route: "/cacao",
    swatches: ["#160d08", "#4a2818", "#8b5a3c", "#e08a55", "#f8eee2"],
    archived: true,
  },
  {
    id: "monsoon",
    name: "Monsoon Fern",
    mood: "Cool & alive",
    description: "Deep peacock teal, luminous sea-glass and warm coral — the glassy hush after rain.",
    route: "/monsoon",
    swatches: ["#062429", "#0f4c54", "#2b9a8e", "#efb08c", "#f2fbfa"],
  },
  {
    id: "honey",
    name: "Wild Honey",
    mood: "Bold & sunny",
    description: "Charcoal olive, amber and cream — sun on a jar of forest honey.",
    route: "/honey",
    swatches: ["#141204", "#3a3612", "#e5b24a", "#9fae5a", "#faf4e2"],
    archived: true,
  },
];

export const activePalettes = palettes.filter((palette) => !palette.archived);

export const shopRoute = "/shop";

export const defaultTheme: ThemeId = activePalettes[0]?.id ?? "monsoon";

export function paletteNumber(id: ThemeId) {
  return palettes.findIndex((palette) => palette.id === id) + 1;
}

export type Slide = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  emphasis: string;
  description: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  facts: { value: string; label: string }[];
  image: string;
  alt: string;
  tag: string;
  stamp: string;
};

export const slides: Slide[] = [
  {
    id: "vision",
    label: "Vision",
    eyebrow: "01 · Vision · Hebri, Western Ghats",
    title: "On a path to create an",
    emphasis: "eco-friendly, sustainable food forest experience.",
    description:
      "We plant more endemic Western Ghats fruit trees, study how diversity improves yield, and promote intercropping's advantages. Each harvest becomes value-added, naturally nurtured produce. This stays true to our sustainability vision while holding space for the flora and fauna, our real shareholders.",
    primary: { label: "Read our vision", href: "#story" },
    facts: [
      { value: "2018", label: "rooted in Hebri" },
      { value: "25+", label: "native plant varieties" },
    ],
    image: "/images/hero-vision.webp",
    alt: "Morning sunbeams filtering through the forest canopy onto a stone path, wooden bench, and shaded veranda at Magadha Vana",
    tag: "01 · Vision",
    stamp: "Est. 2018",
  },
  {
    id: "food-processing",
    label: "Food processing",
    eyebrow: "02 · Food Processing · Farm craft",
    title: "Harvested here,",
    emphasis: "crafted slowly.",
    description:
      "Single-origin cacao, sun-dried spices and stone-milled flours processed right on the farm in micro-batches — slow-cured, unrefined and packed at peak freshness.",
    primary: { label: "Explore farm foods", href: "/shop" },
    secondary: { label: "Our process", href: "#story" },
    facts: [
      { value: "100%", label: "farm processed" },
      { value: "0", label: "refined shortcuts" },
    ],
    image: "/images/hero-food-processing-v2.webp",
    alt: "Hands holding freshly cut heirloom turmeric and curcuma rhizomes in shades of orange, gold, white, and blue at Magadha Vana",
    tag: "02 · Food Processing",
    stamp: "Small batch",
  },
  {
    id: "sustainability",
    label: "Sustainability & living",
    eyebrow: "03 · Sustainability & Farm Living",
    title: "Living with the",
    emphasis: "rhythm of rain.",
    description:
      "Zero-chemical polyculture, rainwater stewardship and unhurried riverside stays — wake to mist over the canopy, firewood meals and living soil.",
    primary: { label: "Explore the farmstay", href: "#farmstay" },
    secondary: { label: "Ask about the stay", href: "https://www.instagram.com/magadha_vana/" },
    facts: [
      { value: "Dec 2026", label: "farmstay opens" },
      { value: "0", label: "chemicals, ever" },
    ],
    image: "/images/hero-sustainability.jpg",
    alt: "A clay-tiled sustainable farm cottage surrounded by lush Western Ghats forest and misty hills",
    tag: "03 · Sustainability & Farm Living",
    stamp: "Waitlist open",
  },
  {
    id: "birds",
    label: "Birds",
    eyebrow: "04 · Birds · Western Ghats corridor",
    title: "A dawn chorus,",
    emphasis: "150 voices strong.",
    description:
      "Leave the riverbank wild and the canopy answers. Over 150 recorded bird species — from Malabar trogons to paradise flycatchers — share our forest.",
    primary: { label: "Read the bird blog", href: "#birds" },
    secondary: { label: "Plan a bird walk", href: "#farmstay" },
    facts: [
      { value: "150+", label: "bird species" },
      { value: "Dawn", label: "guided walks" },
    ],
    image: "/images/hero-birds.jpg",
    alt: "A vibrant Malabar Trogon perched on a mossy branch inside the misty Western Ghats forest",
    tag: "04 · Birds",
    stamp: "150+ species",
  },
  {
    id: "products",
    label: "Products",
    eyebrow: "05 · Products · Direct from the soil",
    title: "Seventy-plus foods",
    emphasis: "from one forest.",
    description:
      "Artisanal cacao trail mixes, wild forest honey, Malabar black pepper and shade-dried moringa — pure, traceable harvest delivered straight from our farm.",
    primary: { label: "Shop all products", href: "/shop" },
    secondary: { label: "See bestsellers", href: "/shop" },
    facts: [
      { value: "70+", label: "farm products" },
      { value: "₹1,250+", label: "free shipping" },
    ],
    image: "/images/hero-products.jpg",
    alt: "Glass jars of wild forest honey, roasted cacao nibs, black pepper and dried kokum on dark slate and wood",
    tag: "05 · Products",
    stamp: "70+ harvest items",
  },
];

export type ProductCategory = "cacao" | "pantry";

export type ProductVariant = {
  weight: string;
  price: number;
  compareAt?: number;
};

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  kicker?: string;
  weight: string;
  price: number;
  compareAt?: number;
  note: string;
  badge?: string;
  image: string;
  bestseller?: boolean;
  variants?: ProductVariant[];
};

export const products: Product[] = [
  {
    id: "coco-a-nut",
    name: "Coco-a-nut",
    category: "cacao",
    weight: "200 g",
    price: 420,
    compareAt: 525,
    note: "Farm cacao, coconut sugar and toasted coconut, caramelised in small batches.",
    badge: "No. 1 bestseller",
    image: "/images/product-coco-a-nut.jpg",
    bestseller: true,
  },
  {
    id: "date-a-cacao",
    name: "Date-a-Cacao",
    category: "cacao",
    weight: "200 g",
    price: 450,
    compareAt: 560,
    note: "Date sugar, Zahidi date bits and warm spice folded through single-origin cacao.",
    badge: "New harvest",
    image: "/images/product-date-a-cacao.jpg",
    bestseller: true,
  },
  {
    id: "energising-seeds",
    name: "Energising Seeds",
    category: "cacao",
    weight: "200 g",
    price: 390,
    note: "Cacao with pumpkin, sunflower, flax, sesame and watermelon seeds.",
    image: "/images/product-energising-seeds.jpg",
    bestseller: true,
  },
  {
    id: "healthy-nuts",
    name: "Healthy Nuts",
    category: "cacao",
    weight: "200 g",
    price: 480,
    note: "Toasted almond, cashew, pistachio and walnut meet farm-grown cacao.",
    image: "/images/product-healthy-nuts.jpg",
    bestseller: true,
  },
  {
    id: "forest-honey",
    name: "Forest Honey",
    category: "pantry",
    weight: "250 g",
    price: 550,
    note: "Raw, unheated honey from wild hives at the forest edge. Nothing added.",
    badge: "Raw harvest",
    image: "/images/product-forest-honey.jpg",
    bestseller: true,
  },
  {
    id: "malabar-pepper",
    name: "Malabar Black Pepper",
    category: "pantry",
    weight: "100 g",
    price: 260,
    note: "Sun-dried pepper from our vines — fresh, pungent and bright.",
    badge: "Single origin",
    image: "/images/product-pepper.jpg",
    bestseller: true,
  },
  {
    id: "moringa",
    name: "Moringa Leaf Powder",
    category: "pantry",
    weight: "150 g",
    price: 240,
    note: "Stone-milled leaves from the farm's moringa trees, dried in the shade.",
    image: "/images/product-moringa.jpg",
    bestseller: true,
  },
  {
    id: "banana-flour",
    name: "Raw Banana Flour",
    category: "pantry",
    weight: "500 g",
    price: 190,
    note: "Green banana, sun-dried and milled — gluten-free and gently sweet.",
    image: "/images/product-banana-flour.jpg",
    bestseller: true,
  },
  {
    id: "ko-kori-rotti",
    name: "Ko-kori da Rotti",
    category: "cacao",
    weight: "220 g",
    price: 430,
    note: "The Tulu pantry, reimagined: puffed rice, spice and cacao for a nostalgic crunch.",
    badge: "Tulu classic",
    image: "/images/product-ko-kori-rotti.jpg",
  },
  {
    id: "tropical-fruits",
    name: "Tropical Fruits",
    category: "cacao",
    weight: "200 g",
    price: 460,
    note: "Cacao caramelised with five farm-grown fruits — mango, pineapple and more.",
    badge: "Fruity",
    image: "/images/product-tropical-fruits.jpg",
  },
  {
    id: "kokum-rinds",
    name: "Sun-kissed Kokum",
    category: "pantry",
    weight: "150 g",
    price: 310,
    note: "Hand-picked kokum rinds, slowly sun-dried. A cool, tart coastal staple.",
    badge: "Sun-dried",
    image: "/images/product-kokum.jpg",
  },
  {
    id: "banana-gummies",
    name: "Banana Gummies",
    category: "pantry",
    weight: "120 g",
    price: 260,
    note: "Naturally sweet banana, sun-dried into chewy little bites. No refined sugar.",
    badge: "Low calorie",
    image: "/images/product-banana-gummies.jpg",
  },
];

export type ShopAisle = {
  id: "spice" | "powders" | "magadha-vana" | "madana";
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  items: Product[];
};

function pickProduct(id: string, kicker?: string): Product {
  const found = products.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown product id: ${id}`);
  }
  return kicker ? { ...found, kicker } : found;
}

export const shopAisles: ShopAisle[] = [
  {
    id: "spice",
    title: "Spices",
    subtitle: "Pepper, kokum, galangal & whole harvest spices.",
    image: "/images/hero-food-processing.jpg",
    imageAlt:
      "Brass bowl of golden farm spices and stone-milled powders with heirloom turmeric roots and glass jars",
    imagePosition: "center 60%",
    items: [
      {
        ...pickProduct("malabar-pepper", "Farm spice"),
        variants: [
          { weight: "100 gm", price: 260 },
          { weight: "250 gm", price: 620 },
        ],
      },
      {
        ...pickProduct("kokum-rinds", "Farm spice"),
        variants: [
          { weight: "100 gm", price: 240 },
          { weight: "250 gm", price: 560 },
        ],
      },
      {
        id: "wild-galangal",
        name: "Sun-dried Galangal",
        category: "pantry",
        kicker: "Farm spice",
        weight: "100 g",
        price: 290,
        note: "Aromatic rhizomes dug from under the forest canopy and slow-cured whole.",
        badge: "Root harvest",
        image: "/images/farm-galangal.jpg",
        variants: [
          { weight: "100 gm", price: 290 },
          { weight: "250 gm", price: 680 },
        ],
      },
      {
        id: "forest-spice-trio",
        name: "Forest Spice Trio",
        category: "pantry",
        kicker: "Farm spice",
        weight: "300 g",
        price: 680,
        compareAt: 790,
        note: "Black pepper, sun-dried kokum and warm coastal whole spices packed together.",
        badge: "Harvest bundle",
        image: "/images/hero-products.jpg",
        variants: [
          { weight: "100 gm", price: 270 },
          { weight: "250 gm", price: 630, compareAt: 720 },
        ],
      },
    ],
  },
  {
    id: "powders",
    title: "Powders",
    subtitle: "Stone-milled leaves, roots, green banana & turmeric blends.",
    image: "/images/powders-turmeric-latte-crop.png",
    imageAlt:
      "Jar of golden turmeric latte mix with fresh turmeric root, cinnamon and red flowers on dark wood",
    imagePosition: "center 50%",
    items: [
      pickProduct("moringa", "Farm powder"),
      pickProduct("banana-flour", "Farm powder"),
      {
        id: "heirloom-turmeric-powder",
        name: "Heirloom Turmeric Powder",
        category: "pantry",
        kicker: "Farm powder",
        weight: "150 g",
        price: 280,
        note: "Deep-orange and golden curcuma rhizomes, sun-cured and stone-ground fresh.",
        badge: "High curcumin",
        image: "/images/hero-food-processing-v2.webp",
      },
      {
        id: "turmeric-latte-mix",
        name: "Turmeric Latte Mix",
        category: "pantry",
        kicker: "Farm powder",
        weight: "150 g",
        price: 360,
        note: "Magadha Vana turmeric blended with Malabar pepper and warm Western Ghats spices.",
        badge: "Spice blend",
        image: "/images/cacao-flatlay.jpg",
      },
    ],
  },
  {
    id: "magadha-vana",
    title: "Magadha Vana",
    subtitle: "Wild forest honey, signature harvests & farm-crafted treats.",
    image: "/images/hero-products.jpg",
    imageAlt:
      "Bowls of Malabar black pepper, sun-dried kokum, cacao nibs and fresh herbs on dark slate and wood",
    imagePosition: "center 55%",
    items: [
      pickProduct("coco-a-nut"),
      pickProduct("forest-honey", "Magadha Vana"),
      pickProduct("date-a-cacao"),
      pickProduct("energising-seeds"),
      pickProduct("healthy-nuts"),
      pickProduct("ko-kori-rotti"),
      pickProduct("tropical-fruits"),
      pickProduct("banana-gummies", "Magadha Vana"),
    ],
  },
  {
    id: "madana",
    title: "Madana",
    subtitle: "Pure cacao chocolates, bars & single-origin cacao products.",
    image: "/images/product-coco-a-nut.jpg",
    imageAlt:
      "Madana Coco-a-nut cacao trail mix pouch beside a fresh cacao pod and toasted coconut cacao bowl",
    imagePosition: "center 48%",
    items: [
      pickProduct("coco-a-nut", "Madana cacao"),
      pickProduct("date-a-cacao", "Madana cacao"),
      pickProduct("energising-seeds", "Madana cacao"),
      pickProduct("healthy-nuts", "Madana cacao"),
      pickProduct("ko-kori-rotti", "Madana cacao"),
      pickProduct("tropical-fruits", "Madana cacao"),
    ],
  },
];

export type Bird = {
  name: string;
  latin: string;
  note: string;
  image: string;
  alt: string;
};

export const birds: Bird[] = [
  {
    name: "Malabar Trogon",
    latin: "Harpactes fasciatus",
    note: "A cobalt flash with a ruby eye — the forest's shyest jewel.",
    image: "/images/bird-trogon.jpg",
    alt: "Malabar Trogon perched on a branch, blue head and yellow belly",
  },
  {
    name: "Paradise Flycatcher",
    latin: "Terpsiphone paradisi",
    note: "A ribbon-tailed dancer that follows the river at first light.",
    image: "/images/bird-flycatcher.jpg",
    alt: "Paradise Flycatcher with a long white tail perched among green branches",
  },
];

export const blogPosts = [
  {
    kicker: "Field notes",
    date: "Nov 2026",
    title: "Dawn at the river: finding the Malabar Trogon",
    read: "6 min read",
    href: "#birds",
  },
  {
    kicker: "Field guide",
    date: "Oct 2026",
    title: "A beginner's guide to birding the Western Ghats",
    read: "9 min read",
    href: "#birds",
  },
  {
    kicker: "Journal",
    date: "Sep 2026",
    title: "Monsoon birdsong: what to listen for in July",
    read: "5 min read",
    href: "#birds",
  },
];

export type StorySectionItem = {
  id: string;
  align: "right" | "left";
  eyebrow: string;
  title: string;
  emphasis: string;
  description: string;
  facts: { value: string; label: string }[];
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  image: string;
  alt: string;
  flipImage?: boolean;
  mobilePosition?: string;
};

export const storySections: StorySectionItem[] = [
  {
    id: "food-forest",
    align: "right",
    eyebrow: "01 · Food Forest",
    title: "A living canopy,",
    emphasis: "not a monocrop.",
    description:
      "Endemic fruit trees shade cacao, pepper climbs jackfruit, and wild roots hold the rain — growing nourishment by keeping the forest whole.",
    facts: [
      { value: "25+", label: "Native trees" },
      { value: "0", label: "Chemicals" },
      { value: "5 layers", label: "Canopy" },
    ],
    primary: { label: "Our story", href: "#story" },
    secondary: { label: "Shop harvest", href: "/shop" },
    image: "/images/hero-vision.jpg",
    alt: "Misty Western Ghats food forest canopy with shade-grown cacao pods and a clear stream",
    mobilePosition: "42% 40%",
  },
  {
    id: "farmstay",
    align: "left",
    eyebrow: "02 · Farm Experiences",
    title: "Slow mornings",
    emphasis: "in the forest.",
    description:
      "Stay at Vana Kutira’s three riverside rooms opening Dec 2026. Wake to birdsong, walk the cacao groves, and eat firewood-cooked meals.",
    facts: [
      { value: "3", label: "River rooms" },
      { value: "Dec 2026", label: "Opening" },
      { value: "Full", label: "Farm board" },
    ],
    primary: {
      label: "Join waitlist",
      href: "https://www.instagram.com/magadha_vana/",
    },
    secondary: { label: "Bird life", href: "#birds" },
    image: "/images/hero-sustainability.jpg",
    alt: "Clay-tiled farm cottage nestled beside lush Western Ghats forest and misty hills",
    mobilePosition: "64% 38%",
  },
  {
    id: "birds",
    align: "right",
    eyebrow: "03 · Birds",
    title: "A dawn chorus,",
    emphasis: "150 voices strong.",
    description:
      "With our riverbank left wild, 150+ bird species share the canopy — from Malabar Trogons and Paradise Flycatchers to hornbills.",
    facts: [
      { value: "150+", label: "Bird species" },
      { value: "Dawn", label: "Walks" },
      { value: "Wild", label: "Riverbank" },
    ],
    primary: {
      label: "Bird notes",
      href: "https://www.instagram.com/magadha_vana/",
    },
    secondary: { label: "Plan a walk", href: "#farmstay" },
    image: "/images/hero-birds.jpg",
    alt: "A vibrant Malabar Trogon perched on a mossy branch inside the misty Western Ghats forest",
    flipImage: true,
    mobilePosition: "72% 30%",
  },
  {
    id: "story",
    align: "left",
    eyebrow: "04 · Magadha Vana",
    title: "Seven years of",
    emphasis: "listening to the land.",
    description:
      "Rooted in Hebri since 2018, every small-batch harvest backs fair village work, monsoon tree planting, and zero-chemical stewardship.",
    facts: [
      { value: "2018", label: "In Hebri" },
      { value: "Village", label: "Crafted" },
      { value: "100%", label: "Traceable" },
    ],
    primary: { label: "See products", href: "#products" },
    secondary: { label: "Visit farm", href: "#farmstay" },
    image: "/images/hero-food-processing.jpg",
    alt: "Farm-grown cacao beans, raw forest honey, heirloom turmeric and spices laid out at the Magadha Vana workshop",
    mobilePosition: "64% 48%",
  },
  {
    id: "products",
    align: "right",
    eyebrow: "05 · Products",
    title: "Seventy-plus foods",
    emphasis: "from one soil.",
    description:
      "Single-origin cacao mixes, raw forest honey, Malabar pepper, and shade-dried moringa — crafted on the farm with zero refined shortcuts.",
    facts: [
      { value: "70+", label: "Products" },
      { value: "Small", label: "Batches" },
      { value: "₹1,250+", label: "Free ship" },
    ],
    primary: { label: "Shop all", href: "/shop" },
    secondary: { label: "Cacao mixes", href: "/shop" },
    image: "/images/hero-products.jpg",
    alt: "Glass jars of wild forest honey, cacao nibs, black pepper and dried kokum arranged on dark slate and wood",
    flipImage: true,
    mobilePosition: "68% 48%",
  },
];

export const navTabs = [
  { id: "shop", label: "Shop" },
  { id: "farmstay", label: "Farmstay" },
  { id: "birds", label: "Bird Blog" },
  { id: "story", label: "Our Story" },
] as const;

export type NavTab = (typeof navTabs)[number]["id"];
