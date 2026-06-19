// Verified Unsplash image pool (all manually confirmed)
// A: 1610030469983 — elegant women's fashion editorial
// B: 1583391733956 — vibrant women's fashion portrait
// C: 1594938298603 — close-up fabric & clothing detail
// D: 1520975954732 — men's fashion portrait
// E: 1548036328   — structured leather handbag
// F: 1543163521   — floral-printed satin heels
// G: 1490481651871 — clothing rack, neutral whites & earth tones
// H: 1558769132   — clothing rack, warm beige & camel tones
// I: 1539109136881 — woman in blue modest wrap coat (hijab fashion)
// J: 1617019114583 — woman in crisp white linen shirt dress
// K: 1572635196237 — classic sunglasses on white surface
// L: 1568252542512 — wine/maroon luxury embellished ball gown
// M: 1608234808654 — woman in tailored grey plaid blazer

const img = (id, size = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${size}&q=85`

export const products = [
  // ── Women – Unstitched ──────────────────────────────────────────────
  {
    id: 1,
    name: "Zara Embroidered 3-Piece",
    category: "women",
    subcategory: "unstitched",
    price: 8990,
    originalPrice: 11990,
    fabric: "Lawn",
    pieces: 3,
    colors: ["#e8d5b7", "#c9a87c", "#8b5e3c"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1610030469983-98e550d6193c"),   // A — women's fashion
      img("1490481651871-ab68de25d43d"),   // G — clothing rack, neutral tones
    ],
    tags: ["NEW IN", "SALE"],
    description:
      "A stunning 3-piece embroidered lawn suit featuring intricate floral embroidery on the shirt front, paired with a printed dupatta and coordinated trousers.",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    shirtType: "Straight Shirt",
  },
  {
    id: 2,
    name: "Noor Digital Print 2-Piece",
    category: "women",
    subcategory: "unstitched",
    price: 5490,
    originalPrice: null,
    fabric: "Cambric",
    pieces: 2,
    colors: ["#d4a5a5", "#8b4513", "#2c1810"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1583391733956-6c78276477e2"),   // B — vibrant women's fashion
      img("1558769132-cb1aea458c5e"),       // H — clothing rack, warm camel
    ],
    tags: ["NEW IN"],
    description:
      "Elegant 2-piece digital print cambric suit with bold contemporary patterns, premium stitching finish, and a flowing A-line silhouette.",
    rating: 4.3,
    reviews: 89,
    inStock: true,
    shirtType: "A-Line Shirt",
  },
  {
    id: 3,
    name: "Lamha Silk Embroidered",
    category: "luxury",
    subcategory: "luxury-pret",
    price: 22990,
    originalPrice: 27990,
    fabric: "Silk",
    pieces: 3,
    colors: ["#8B0000", "#1a1a2e", "#2c5f2e"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1568252542512-9fe8fe9c87bb"),   // L — wine luxury embellished gown
      img("1539109136881-3be0616acf4b"),   // I — elegant woman in modest wrap
    ],
    tags: ["LUXURY", "SALE"],
    description:
      "Premium pure silk 3-piece luxury pret suit with hand-crafted zardozi embellishments, a rich drape, and couture-level finishing.",
    rating: 4.8,
    reviews: 56,
    inStock: true,
    shirtType: "Straight Shirt",
  },
  {
    id: 4,
    name: "Farah Printed Lawn 3-Piece",
    category: "women",
    subcategory: "unstitched",
    price: 6990,
    originalPrice: 8500,
    fabric: "Lawn",
    pieces: 3,
    colors: ["#f4e4bc", "#b5c4b1", "#b08d8d"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1617019114583-affb34d1b3cd"),   // J — woman in white linen dress
      img("1610030469983-98e550d6193c"),   // A — women's fashion
    ],
    tags: ["SALE"],
    description:
      "Fresh floral printed 3-piece lawn suit with a colour-coordinated dupatta and digitally printed trousers — perfect for summer days.",
    rating: 4.2,
    reviews: 203,
    inStock: true,
    shirtType: "Tunic",
  },
  {
    id: 5,
    name: "Aiza Ready to Wear Kurta",
    category: "women",
    subcategory: "ready-to-wear",
    price: 4990,
    originalPrice: null,
    fabric: "Cotton",
    pieces: 1,
    colors: ["#f5f5dc", "#d2b48c", "#8b0000"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1608234808654-2a8875faa7fd"),   // M — woman in tailored blazer
      img("1617019114583-affb34d1b3cd"),   // J — white linen dress
    ],
    tags: ["READY TO WEAR"],
    description:
      "Comfortable ready-to-wear pure cotton kurta with subtle thread embellishments at the neckline, perfect for daily elegance.",
    rating: 4.4,
    reviews: 167,
    inStock: true,
    shirtType: "Kurti",
  },
  {
    id: 6,
    name: "Rafia Linen Unstitched",
    category: "women",
    subcategory: "unstitched",
    price: 7490,
    originalPrice: null,
    fabric: "Linen",
    pieces: 3,
    colors: ["#e8e8d0", "#c5b4a0", "#7a6555"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1558769132-cb1aea458c5e"),       // H — warm-tone clothing rack
      img("1490481651871-ab68de25d43d"),   // G — neutral-tone clothing rack
    ],
    tags: ["NEW IN"],
    description:
      "Premium textured linen 3-piece unstitched suit featuring sophisticated tonal embroidery on the shirt front and a self-printed trouser.",
    rating: 4.6,
    reviews: 94,
    inStock: true,
    shirtType: "Straight Shirt",
  },

  // ── Men ─────────────────────────────────────────────────────────────
  {
    id: 7,
    name: "Naqsh Men's Embroidered Kurta",
    category: "men",
    subcategory: "stitched",
    price: 9990,
    originalPrice: 12990,
    fabric: "Jacquard",
    pieces: 2,
    colors: ["#f5f5f5", "#c8a96e", "#2c2c2c"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      img("1520975954732-35dd22299614"),   // D — men's fashion portrait
      img("1594938298603-c8148c4b5696"),   // C — fabric/clothing detail
    ],
    tags: ["MEN", "SALE"],
    description:
      "Sophisticated men's jacquard kurta shalwar set with intricate collar embroidery and a refined fit — made for eid and formal occasions.",
    rating: 4.7,
    reviews: 112,
    inStock: true,
    shirtType: "Kurta",
  },
  {
    id: 8,
    name: "Men's Classic Unstitched Suit",
    category: "men",
    subcategory: "unstitched",
    price: 5990,
    originalPrice: null,
    fabric: "Blended",
    pieces: 2,
    colors: ["#d4c4a8", "#8b7355", "#4a3728"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [
      img("1520975954732-35dd22299614"),   // D — men's fashion
      img("1490481651871-ab68de25d43d"),   // G — clothing rack (unstitched feel)
    ],
    tags: ["MEN"],
    description:
      "Classic blended-fabric 2-piece unstitched suit for a refined tailored look — ideal for daily wear and semi-formal events.",
    rating: 4.3,
    reviews: 78,
    inStock: true,
    shirtType: "Kurta",
  },

  // ── Luxury ──────────────────────────────────────────────────────────
  {
    id: 9,
    name: "Velvet Embellished Gown",
    category: "luxury",
    subcategory: "luxury-pret",
    price: 35990,
    originalPrice: 42000,
    fabric: "Velvet",
    pieces: 1,
    colors: ["#722F37", "#1C1C1C", "#2E8B57"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1568252542512-9fe8fe9c87bb"),   // L — luxury embellished gown
      img("1583391733956-6c78276477e2"),   // B — vibrant fashion portrait
    ],
    tags: ["LUXURY", "SALE"],
    description:
      "Opulent velvet gown with hand-placed Swarovski crystals, intricate resham threadwork, and a dramatic flared skirt — the epitome of luxury.",
    rating: 4.9,
    reviews: 34,
    inStock: true,
    shirtType: "Dress",
  },
  {
    id: 10,
    name: "Luxe Pair — Chiffon Shirt & Trouser",
    category: "luxury",
    subcategory: "luxe-pair",
    price: 18990,
    originalPrice: null,
    fabric: "Chiffon",
    pieces: 2,
    colors: ["#F5F5DC", "#D2B48C", "#B0A090"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1539109136881-3be0616acf4b"),   // I — elegant woman in wrap coat
      img("1610030469983-98e550d6193c"),   // A — women's fashion editorial
    ],
    tags: ["LUXURY"],
    description:
      "Refined chiffon luxe pair — flowing shirt with tonal printed hem paired with coordinated tailored trousers, perfect for formal evenings.",
    rating: 4.7,
    reviews: 45,
    inStock: true,
    shirtType: "Straight Shirt",
  },

  // ── Women – FTB & RTW (continued) ───────────────────────────────────
  {
    id: 11,
    name: "Summer Freedom to Buy — Printed Lawn",
    category: "women",
    subcategory: "ftb",
    price: 850,
    originalPrice: null,
    fabric: "Lawn",
    pieces: 1,
    colors: ["#FFF8E7", "#90EE90", "#ADD8E6"],
    sizes: ["1m", "1.5m", "2m", "2.5m", "3m"],
    images: [
      img("1490481651871-ab68de25d43d"),   // G — clothing rack neutral
      img("1558769132-cb1aea458c5e"),       // H — clothing rack warm
    ],
    tags: ["FTB"],
    description:
      "Freedom to Buy printed lawn fabric sold per metre — choose your quantity, take it to your tailor, and create your own custom design.",
    rating: 4.1,
    reviews: 521,
    inStock: true,
    shirtType: null,
  },
  {
    id: 12,
    name: "Ombre Embroidered Organza Shirt",
    category: "women",
    subcategory: "ready-to-wear",
    price: 6490,
    originalPrice: 7990,
    fabric: "Organza",
    pieces: 1,
    colors: ["#FFB6C1", "#DDA0DD", "#E6E6FA"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1594938298603-c8148c4b5696"),   // C — fabric & clothing detail
      img("1583391733956-6c78276477e2"),   // B — vibrant women's fashion
    ],
    tags: ["SALE", "READY TO WEAR"],
    description:
      "Dreamy ombre organza shirt with scattered hand-embroidered flowers — ready to pair with straight trousers or palazzo pants.",
    rating: 4.5,
    reviews: 76,
    inStock: true,
    shirtType: "Straight Shirt",
  },

  // ── Accessories ──────────────────────────────────────────────────────
  {
    id: 13,
    name: "Embroidered Clutch Bag",
    category: "accessories",
    subcategory: "bags",
    price: 4990,
    originalPrice: null,
    fabric: null,
    pieces: 1,
    colors: ["#C0A060", "#1C1C1C", "#8B0000"],
    sizes: ["One Size"],
    images: [
      img("1548036328-c9fa89d128fa"),       // E — structured leather handbag
      img("1539109136881-3be0616acf4b"),   // I — styled outfit with bag
    ],
    tags: ["ACCESSORIES"],
    description:
      "Handcrafted embroidered clutch bag with intricate mirror work and a gold clasp — the perfect formal event companion.",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    shirtType: null,
  },
  {
    id: 14,
    name: "Floral Satin Heels",
    category: "accessories",
    subcategory: "footwear",
    price: 3490,
    originalPrice: 4500,
    fabric: null,
    pieces: 1,
    colors: ["#4169E1", "#FF69B4", "#FF6347"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    images: [
      img("1543163521-1bf539c55dd2"),       // F — floral printed satin heels
      img("1594938298603-c8148c4b5696"),   // C — fashion detail close-up
    ],
    tags: ["ACCESSORIES", "SALE"],
    description:
      "Stunning floral-print satin point-toe heels with a sky-high stiletto — designed to make every entrance unforgettable.",
    rating: 4.4,
    reviews: 134,
    inStock: true,
    shirtType: null,
  },
  {
    id: 15,
    name: "Silk Embroidered Wrap",
    category: "accessories",
    subcategory: "wraps",
    price: 2990,
    originalPrice: null,
    fabric: "Silk",
    pieces: 1,
    colors: ["#8B0000", "#1C1C1C", "#F5F5DC"],
    sizes: ["One Size"],
    images: [
      img("1539109136881-3be0616acf4b"),   // I — woman wearing elegant wrap
      img("1572635196237-14b3f281503f"),   // K — classic accessories on white
    ],
    tags: ["ACCESSORIES"],
    description:
      "Luxurious pure silk wrap with a hand-embroidered scalloped border — drape it as a dupatta, shawl, or evening wrap.",
    rating: 4.5,
    reviews: 67,
    inStock: true,
    shirtType: null,
  },
  {
    id: 16,
    name: "MONO Edit — Solid Cotton Suit",
    category: "women",
    subcategory: "unstitched",
    price: 4490,
    originalPrice: null,
    fabric: "Cotton",
    pieces: 3,
    colors: ["#F5F5F5", "#D3D3D3", "#1C1C1C", "#A0522D"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      img("1608234808654-2a8875faa7fd"),   // M — clean tailored blazer look
      img("1558769132-cb1aea458c5e"),       // H — warm minimal clothing rack
    ],
    tags: ["NEW IN"],
    description:
      "The MONO Edit — pure cotton unstitched 3-piece suit in a clean solid tone. Less noise, more style. For the modern minimalist wardrobe.",
    rating: 4.3,
    reviews: 210,
    inStock: true,
    shirtType: "Straight Shirt",
  },
]

export const categories = [
  {
    id: "women",
    name: "Women",
    image: img("1610030469983-98e550d6193c", 800),
    subcategories: [
      { id: "ready-to-wear", name: "Ready to Wear" },
      { id: "unstitched", name: "Unstitched" },
      { id: "ftb", name: "Freedom to Buy" },
      { id: "bottoms", name: "Bottoms" },
    ],
  },
  {
    id: "luxury",
    name: "Luxury",
    image: img("1568252542512-9fe8fe9c87bb", 800),
    subcategories: [
      { id: "luxury-pret", name: "Luxury Pret" },
      { id: "ready-to-stitch", name: "Ready to Stitch" },
      { id: "loungewear", name: "Loungewear" },
      { id: "luxe-pair", name: "Luxe Pair" },
    ],
  },
  {
    id: "men",
    name: "Men",
    image: img("1520975954732-35dd22299614", 800),
    subcategories: [
      { id: "luxury", name: "Luxury" },
      { id: "unstitched", name: "Unstitched" },
      { id: "stitched", name: "Stitched" },
    ],
  },
  {
    id: "accessories",
    name: "Accessories",
    image: img("1548036328-c9fa89d128fa", 800),
    subcategories: [
      { id: "bags", name: "Bags" },
      { id: "footwear", name: "Footwear" },
      { id: "wraps", name: "Wraps" },
      { id: "camisoles", name: "Camisoles" },
    ],
  },
]

export const heroSlides = [
  {
    id: 1,
    title: "MONO Edit",
    subtitle: "Less Noise, More Style",
    description: "Timeless pieces for the modern woman",
    cta: "Shop Now",
    ctaLink: "/collections/women",
    image: img("1617019114583-affb34d1b3cd", 1600), // J — crisp white linen dress, clean & minimal
  },
  {
    id: 2,
    title: "Summer '26 Collection",
    subtitle: "Fresh Arrivals — Lawn & Cambric",
    description: "Explore our latest seasonal drops",
    cta: "Explore Now",
    ctaLink: "/collections/women",
    image: img("1610030469983-98e550d6193c", 1600), // A — vibrant women's fashion
  },
  {
    id: 3,
    title: "Luxury Pret",
    subtitle: "Elevate Every Occasion",
    description: "Handcrafted luxury for the discerning few",
    cta: "View Luxury",
    ctaLink: "/collections/luxury",
    image: img("1568252542512-9fe8fe9c87bb", 1600), // L — wine luxury embellished gown
  },
]

export const formatPrice = (price) => `Rs. ${price.toLocaleString('en-PK')}`
