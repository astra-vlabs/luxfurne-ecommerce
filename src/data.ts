export interface ColorOption {
  name: string
  hex: string
}

export interface Review {
  id: string
  author: string
  avatar: string
  rating: number
  date: string
  title: string
  text: string
  verified: boolean
  images?: string[]
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: number
  oldPrice: number
  rating: number
  reviewsCount: number
  img: string
  images: string[]
  lime?: boolean
  colors: ColorOption[]
  materials: string[]
  sizes: string[]
  stock: number
  badges: string[]
  description: string
  specs: Record<string, string>
  dimensions: string
  tags: ('trending' | 'new' | 'bestseller' | 'favorite' | 'flash')[]
  views: number
  sold: number
  addedAt: string
}

const COLORS = {
  tan: { name: 'Tan Leather', hex: '#c06142' },
  black: { name: 'Onyx Black', hex: '#23252b' },
  oak: { name: 'Natural Oak', hex: '#c89b62' },
  cream: { name: 'Cream Linen', hex: '#e9e2d4' },
  gray: { name: 'Ash Gray', hex: '#9b9ca0' },
  white: { name: 'Pure White', hex: '#f4f3f0' },
  olive: { name: 'Olive', hex: '#8a8a6d' },
  blush: { name: 'Blush Rose', hex: '#cfa2a0' },
}

export const products: Product[] = [
  {
    id: 'verona-classic',
    name: 'THE VERONA CLASSIC',
    brand: 'Boca do Lobo',
    category: 'Chair',
    price: 100,
    oldPrice: 135,
    rating: 4.8,
    reviewsCount: 17,
    img: '/images/unsplash-statement-chair.jpg',
    images: ['/images/unsplash-statement-chair.jpg', '/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp', '/images/imgi_25_650111238_18447760372110619_1866912640204947694_n.webp'],
    lime: true,
    colors: [COLORS.tan, COLORS.black, COLORS.cream],
    materials: ['Vegan Leather', 'Powder-coated Steel'],
    sizes: ['Standard', 'Wide'],
    stock: 14,
    badges: ['Best Seller', '-26%'],
    description:
      'The Verona Classic is a sculptural statement chair wrapped in supple tan leather. Its winged silhouette cradles the body while the matte black swivel base keeps the profile light and modern — a handcrafted centerpiece for studies, lounges and reading corners.',
    specs: {
      Frame: 'Reinforced steel with swivel base',
      Upholstery: 'Top-grain vegan leather',
      'Seat Height': '46 cm',
      'Weight Capacity': '150 kg',
      Assembly: 'No assembly required',
    },
    dimensions: 'W 66 × D 62 × H 84 cm',
    tags: ['bestseller', 'trending', 'flash'],
    views: 4820,
    sold: 1260,
    addedAt: '2025-11-03',
  },
  {
    id: 'milan-lounge',
    name: 'THE MILAN LOUNGE',
    brand: 'Jonathan Adler',
    category: 'Chair',
    price: 120,
    oldPrice: 145,
    rating: 4.6,
    reviewsCount: 9,
    img: '/images/imgi_22_649680997_18447801178110619_1663847837031250371_n.webp',
    images: ['/images/imgi_22_649680997_18447801178110619_1663847837031250371_n.webp', '/images/unsplash-statement-chair.jpg', '/images/imgi_30_649542305_18447380500110619_9051079576003591326_n.webp'],
    colors: [COLORS.black, COLORS.oak],
    materials: ['Bent Walnut Plywood', 'PU Leather'],
    sizes: ['Standard'],
    stock: 8,
    badges: ['-17%'],
    description:
      'Mid-century curves meet modern comfort. The Milan Lounge pairs a bentwood walnut shell with a padded onyx leather seat, floating on splayed hardwood legs. Compact enough for apartments, striking enough for galleries.',
    specs: {
      Frame: 'Bent walnut plywood',
      Upholstery: 'Padded PU leather',
      'Seat Height': '44 cm',
      'Weight Capacity': '130 kg',
      Assembly: 'Legs attach in 10 minutes',
    },
    dimensions: 'W 60 × D 58 × H 78 cm',
    tags: ['trending', 'favorite'],
    views: 3940,
    sold: 870,
    addedAt: '2025-12-18',
  },
  {
    id: 'roma-chair',
    name: 'THE ROMA CHAIR',
    brand: 'Ashley',
    category: 'Chair',
    price: 90,
    oldPrice: 120,
    rating: 4.9,
    reviewsCount: 32,
    img: '/images/imgi_23_649248735_18447801166110619_5919325609753645614_n.webp',
    images: ['/images/imgi_23_649248735_18447801166110619_5919325609753645614_n.webp', '/images/imgi_29_649512169_18447380491110619_8633188732586729976_n.webp', '/images/imgi_26_649883207_18447760351110619_2809239492042300270_n.webp'],
    colors: [COLORS.oak, COLORS.white],
    materials: ['Solid Beech Wood'],
    sizes: ['Adult', 'Kids'],
    stock: 26,
    badges: ['Top Rated', '-25%'],
    description:
      'A farmhouse icon, reborn. The Roma Chair is carved from solid beech with a hand-finished honey lacquer, available in adult and kids sizes so the whole family gathers around one table in matching style.',
    specs: {
      Frame: 'Solid beech wood',
      Finish: 'Honey matte lacquer',
      'Seat Height': '45 cm (adult) / 32 cm (kids)',
      'Weight Capacity': '140 kg',
      Assembly: 'Pre-assembled',
    },
    dimensions: 'W 44 × D 48 × H 90 cm',
    tags: ['bestseller', 'favorite'],
    views: 6210,
    sold: 2140,
    addedAt: '2025-09-20',
  },
  {
    id: 'aurora-armchair',
    name: 'THE AURORA ARMCHAIR',
    brand: 'Outer',
    category: 'Armchair',
    price: 240,
    oldPrice: 290,
    rating: 4.7,
    reviewsCount: 21,
    img: '/images/imgi_24_651340019_18447760390110619_8077576277843848351_n.webp',
    images: ['/images/imgi_24_651340019_18447760390110619_8077576277843848351_n.webp', '/images/imgi_27_650088271_18447760402110619_8978221064122935082_n.webp', '/images/unsplash-living-room.jpg'],
    colors: [COLORS.cream, COLORS.gray, COLORS.olive],
    materials: ['Boucle Fabric', 'Oak Legs'],
    sizes: ['Standard', 'Grand'],
    stock: 11,
    badges: ['New', '-17%'],
    description:
      'Sink into the Aurora — a cloud-like boucle armchair with a generous curved shell and warm oak legs. Designed for slow Sunday mornings, it pairs beautifully with the Linen Cloud sofa collection.',
    specs: {
      Frame: 'Kiln-dried hardwood',
      Upholstery: 'Teddy boucle, OEKO-TEX certified',
      'Seat Height': '42 cm',
      'Weight Capacity': '160 kg',
      Assembly: 'Legs attach in 5 minutes',
    },
    dimensions: 'W 88 × D 84 × H 78 cm',
    tags: ['new', 'trending', 'flash'],
    views: 5470,
    sold: 640,
    addedAt: '2026-05-12',
  },
  {
    id: 'oslo-coffee-table',
    name: 'THE OSLO COFFEE TABLE',
    brand: 'Outer',
    category: 'Cabinet',
    price: 180,
    oldPrice: 210,
    rating: 4.5,
    reviewsCount: 12,
    img: '/images/imgi_25_650111238_18447760372110619_1866912640204947694_n.webp',
    images: ['/images/imgi_25_650111238_18447760372110619_1866912640204947694_n.webp', '/images/imgi_27_650088271_18447760402110619_8978221064122935082_n.webp', '/images/unsplash-side-table.jpg'],
    colors: [COLORS.oak, COLORS.white],
    materials: ['White Oak', 'Lacquered MDF'],
    sizes: ['90 cm', '110 cm'],
    stock: 7,
    badges: ['-14%'],
    description:
      'Scandinavian simplicity with a hidden trick — the Oslo features a full-width soft-close drawer concealed in its lacquered apron. White oak veneer, rounded corners, no visible hardware.',
    specs: {
      Top: 'White oak veneer',
      Drawer: 'Full-width, soft-close',
      Legs: 'Solid oak, splayed',
      Care: 'Wipe with damp cloth',
      Assembly: 'Legs attach in 10 minutes',
    },
    dimensions: 'W 110 × D 60 × H 38 cm',
    tags: ['favorite'],
    views: 2890,
    sold: 510,
    addedAt: '2026-01-25',
  },
  {
    id: 'nordic-desk-set',
    name: 'THE NORDIC DESK SET',
    brand: 'Jonathan Adler',
    category: 'Cabinet',
    price: 320,
    oldPrice: 380,
    rating: 4.4,
    reviewsCount: 8,
    img: '/images/imgi_29_649512169_18447380491110619_8633188732586729976_n.webp',
    images: ['/images/imgi_29_649512169_18447380491110619_8633188732586729976_n.webp', '/images/imgi_26_649883207_18447760351110619_2809239492042300270_n.webp', '/images/imgi_30_649542305_18447380500110619_9051079576003591326_n.webp'],
    colors: [COLORS.oak, { name: 'Citrus Yellow', hex: '#d9c742' }],
    materials: ['Oak', 'Velvet'],
    sizes: ['Desk + Chair'],
    stock: 5,
    badges: ['Bundle', '-16%'],
    description:
      'A complete home-office corner: slim oak writing desk with cable cut-outs plus the citrus velvet task chair shown. Compact footprint, full-size comfort, zero visual clutter.',
    specs: {
      Desk: 'Oak veneer, 2 drawers',
      Chair: 'Velvet upholstery, beech legs',
      'Desk Size': 'W 110 × D 50 cm',
      Cable: 'Dual grommets',
      Assembly: '25 minutes',
    },
    dimensions: 'W 110 × D 50 × H 75 cm',
    tags: ['new'],
    views: 1980,
    sold: 230,
    addedAt: '2026-04-02',
  },
  {
    id: 'bergen-dining-duo',
    name: 'THE BERGEN DINING DUO',
    brand: 'Ashley',
    category: 'Chair',
    price: 150,
    oldPrice: 185,
    rating: 4.6,
    reviewsCount: 14,
    img: '/images/imgi_30_649542305_18447380500110619_9051079576003591326_n.webp',
    images: ['/images/imgi_30_649542305_18447380500110619_9051079576003591326_n.webp', '/images/imgi_23_649248735_18447801166110619_5919325609753645614_n.webp', '/images/imgi_25_650111238_18447760372110619_1866912640204947694_n.webp'],
    colors: [COLORS.white, COLORS.black],
    materials: ['Polypropylene', 'Beech'],
    sizes: ['Set of 2', 'Set of 4'],
    stock: 19,
    badges: ['-19%'],
    description:
      'Two sculpted shell chairs in matte white with solid beech dowel legs. Stackable, wipeable, and endlessly versatile — dining room today, desk chair tomorrow.',
    specs: {
      Shell: 'Matte polypropylene',
      Legs: 'Solid beech',
      Stackable: 'Yes, up to 4',
      'Outdoor Safe': 'Covered patios',
      Assembly: 'Pre-assembled',
    },
    dimensions: 'W 46 × D 50 × H 82 cm',
    tags: ['bestseller'],
    views: 3320,
    sold: 980,
    addedAt: '2025-10-15',
  },
  {
    id: 'blush-accent-chair',
    name: 'THE BLUSH ACCENT CHAIR',
    brand: 'Jonathan Adler',
    category: 'Armchair',
    price: 130,
    oldPrice: 160,
    rating: 4.3,
    reviewsCount: 7,
    img: '/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp',
    images: ['/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp', '/images/imgi_24_651340019_18447760390110619_8077576277843848351_n.webp', '/images/unsplash-side-table.jpg'],
    colors: [COLORS.blush, COLORS.gray],
    materials: ['Velvet', 'Steel'],
    sizes: ['Standard'],
    stock: 0,
    badges: ['-19%'],
    description:
      'A petite mid-century accent chair in dusty blush velvet with hairpin steel legs. Small enough for entryways and bedroom corners, soft enough to claim as your reading spot.',
    specs: {
      Upholstery: 'Crushed velvet',
      Legs: 'Black hairpin steel',
      'Seat Height': '43 cm',
      'Weight Capacity': '120 kg',
      Assembly: 'Legs attach in 5 minutes',
    },
    dimensions: 'W 58 × D 60 × H 76 cm',
    tags: ['favorite'],
    views: 2110,
    sold: 340,
    addedAt: '2026-02-14',
  },
  {
    id: 'glass-side-table',
    name: 'THE GLASS SIDE TABLE',
    brand: 'Boca do Lobo',
    category: 'Cabinet',
    price: 95,
    oldPrice: 115,
    rating: 4.2,
    reviewsCount: 6,
    img: '/images/unsplash-side-table.jpg',
    images: ['/images/unsplash-side-table.jpg', '/images/imgi_25_650111238_18447760372110619_1866912640204947694_n.webp', '/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp'],
    colors: [{ name: 'Brass', hex: '#b6915f' }, COLORS.black],
    materials: ['Tempered Glass', 'Brass'],
    sizes: ['45 cm', '55 cm'],
    stock: 13,
    badges: ['-17%'],
    description:
      'A jewel of a side table: tempered glass disc on a sculptural brass wire base. Pairs with the matching counter stool shown, sold separately.',
    specs: {
      Top: '8 mm tempered glass',
      Base: 'Brushed brass wire',
      'Max Load': '15 kg',
      Care: 'Glass cleaner safe',
      Assembly: 'Pre-assembled',
    },
    dimensions: 'Ø 45 × H 52 cm',
    tags: ['new'],
    views: 1540,
    sold: 190,
    addedAt: '2026-05-28',
  },
  {
    id: 'linen-cloud-sofa',
    name: 'THE LINEN CLOUD SOFA',
    brand: 'Outer',
    category: 'Sofa',
    price: 890,
    oldPrice: 1050,
    rating: 4.9,
    reviewsCount: 41,
    img: '/images/imgi_27_650088271_18447760402110619_8978221064122935082_n.webp',
    images: ['/images/imgi_27_650088271_18447760402110619_8978221064122935082_n.webp', '/images/unsplash-living-room.jpg', '/images/imgi_24_651340019_18447760390110619_8077576277843848351_n.webp'],
    colors: [COLORS.cream, COLORS.gray, COLORS.olive],
    materials: ['Belgian Linen', 'Feather-down Blend'],
    sizes: ['3-Seater', '4-Seater', 'Chaise'],
    stock: 6,
    badges: ['Best Seller', '-15%'],
    description:
      'Our flagship. The Linen Cloud is a deep, feather-wrapped three-seater dressed in stonewashed Belgian linen. Removable, machine-washable covers and a modular frame that grows with your living room.',
    specs: {
      Frame: 'FSC-certified hardwood',
      Cushions: 'Feather-down wrapped foam',
      Cover: 'Removable, washable linen',
      'Seat Depth': '64 cm',
      Assembly: 'Modular, tool-free',
    },
    dimensions: 'W 240 × D 98 × H 86 cm',
    tags: ['bestseller', 'trending', 'favorite', 'flash'],
    views: 8930,
    sold: 1870,
    addedAt: '2025-08-30',
  },
  {
    id: 'ash-gray-loveseat',
    name: 'THE ASH GRAY LOVESEAT',
    brand: 'Ashley',
    category: 'Sofa',
    price: 640,
    oldPrice: 720,
    rating: 4.7,
    reviewsCount: 23,
    img: '/images/unsplash-loveseat.jpg',
    images: ['/images/unsplash-loveseat.jpg', '/images/unsplash-shelf.jpg', '/images/imgi_27_650088271_18447760402110619_8978221064122935082_n.webp'],
    colors: [COLORS.gray, COLORS.cream],
    materials: ['Woven Fabric', 'Beech Legs'],
    sizes: ['2-Seater', '3-Seater'],
    stock: 9,
    badges: ['-11%'],
    description:
      'A tufted wingback loveseat with tapered beech legs and a tailored ash-gray weave. Classic lines, compact proportions — made for reading nooks and refined small spaces.',
    specs: {
      Frame: 'Kiln-dried beech',
      Upholstery: 'High-twist woven fabric',
      Tufting: 'Hand-pulled buttons',
      'Seat Height': '45 cm',
      Assembly: 'Legs attach in 10 minutes',
    },
    dimensions: 'W 152 × D 78 × H 92 cm',
    tags: ['trending', 'favorite'],
    views: 4210,
    sold: 760,
    addedAt: '2025-11-22',
  },
  {
    id: 'studio-bookshelf',
    name: 'THE STUDIO BOOKSHELF',
    brand: 'Boca do Lobo',
    category: 'Wardrobe',
    price: 210,
    oldPrice: 260,
    rating: 4.5,
    reviewsCount: 11,
    img: '/images/imgi_26_649883207_18447760351110619_2809239492042300270_n.webp',
    images: ['/images/imgi_26_649883207_18447760351110619_2809239492042300270_n.webp', '/images/imgi_28_649510279_18447380512110619_3330198598705443866_n.webp', '/images/unsplash-loveseat.jpg'],
    colors: [COLORS.white, COLORS.oak],
    materials: ['Lacquered MDF'],
    sizes: ['3-Tier', '5-Tier'],
    stock: 16,
    badges: ['-19%'],
    description:
      'A staircase silhouette of open cubes in crisp white lacquer. Style it as a room divider, display wall or overgrown plant shelf — every angle is the good angle.',
    specs: {
      Material: 'Lacquered MDF, rounded edges',
      Cubes: '8 open compartments',
      'Wall Anchor': 'Included',
      'Max Load': '12 kg per shelf',
      Assembly: '35 minutes',
    },
    dimensions: 'W 120 × D 30 × H 150 cm',
    tags: ['new'],
    views: 1720,
    sold: 280,
    addedAt: '2026-03-19',
  },
  {
    id: 'atelier-display-unit',
    name: 'THE ATELIER DISPLAY UNIT',
    brand: 'Jonathan Adler',
    category: 'Wardrobe',
    price: 230,
    oldPrice: 280,
    rating: 4.6,
    reviewsCount: 13,
    img: '/images/imgi_28_649510279_18447380512110619_3330198598705443866_n.webp',
    images: ['/images/imgi_28_649510279_18447380512110619_3330198598705443866_n.webp', '/images/imgi_26_649883207_18447760351110619_2809239492042300270_n.webp', '/images/unsplash-shelf.jpg'],
    colors: [COLORS.white, COLORS.black],
    materials: ['Lacquered MDF', 'Steel Back'],
    sizes: ['8-Cube', '12-Cube'],
    stock: 10,
    badges: ['-18%'],
    description:
      'Gallery walls, bottled. The Atelier is an eight-cube display tower with a reinforced steel back panel, built to showcase ceramics, books and the things you actually love.',
    specs: {
      Material: 'Lacquered MDF + steel back',
      Cubes: '8 display compartments',
      'Wall Anchor': 'Included',
      'Max Load': '15 kg per shelf',
      Assembly: '40 minutes',
    },
    dimensions: 'W 78 × D 36 × H 160 cm',
    tags: ['favorite', 'flash'],
    views: 2640,
    sold: 410,
    addedAt: '2026-01-08',
  },
]

export const productById = (id: string) => products.find((p) => p.id === id)

export interface Bundle {
  id: string
  name: string
  tagline: string
  img: string
  productIds: string[]
  discount: number
}

export const bundles: Bundle[] = [
  {
    id: 'living-room-bundle',
    name: 'LIVING ROOM BUNDLE',
    tagline: 'Sofa, armchair & coffee table',
    img: '/images/unsplash-living-room.jpg',
    productIds: ['linen-cloud-sofa', 'aurora-armchair', 'oslo-coffee-table'],
    discount: 20,
  },
  {
    id: 'bedroom-bundle',
    name: 'BEDROOM BUNDLE',
    tagline: 'Accent chair, side table & shelf',
    img: '/images/unsplash-shelf.jpg',
    productIds: ['blush-accent-chair', 'glass-side-table', 'studio-bookshelf'],
    discount: 15,
  },
  {
    id: 'office-bundle',
    name: 'OFFICE BUNDLE',
    tagline: 'Desk set, chair & display unit',
    img: '/images/imgi_29_649512169_18447380491110619_8633188732586729976_n.webp',
    productIds: ['nordic-desk-set', 'verona-classic', 'atelier-display-unit'],
    discount: 18,
  },
  {
    id: 'dining-bundle',
    name: 'DINING BUNDLE',
    tagline: 'Dining duo & classic chairs',
    img: '/images/unsplash-loveseat.jpg',
    productIds: ['bergen-dining-duo', 'roma-chair', 'ash-gray-loveseat'],
    discount: 12,
  },
]

export const bundlePrice = (b: Bundle) => {
  const total = b.productIds.reduce((s, id) => s + (productById(id)?.price ?? 0), 0)
  return { total, discounted: Math.round(total * (1 - b.discount / 100)) }
}

export interface BlogPost {
  id: string
  title: string
  category: string
  excerpt: string
  img: string
  date: string
  readTime: string
  body: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 'warm-minimalism',
    title: 'Warm Minimalism: The 2026 Living Room Formula',
    category: 'Interior Design Tips',
    excerpt:
      'Linen, white oak and one sculptural accent — how to keep a minimalist room from feeling cold.',
    img: '/images/unsplash-living-room.jpg',
    date: 'Jun 2, 2026',
    readTime: '6 min read',
    body: [
      'Minimalism got a reputation for being cold. The 2026 answer is warmth through material, not clutter: stonewashed linen, white oak, boucle and brass.',
      'Start with a neutral anchor piece — a sofa in cream or ash — then add exactly one sculptural accent chair. The Verona Classic in tan leather is the move this season.',
      'Finally, layer texture in threes: a wool rug, a linen throw, a ceramic vase. Resist the fourth. That restraint is the whole trick.',
    ],
  },
  {
    id: 'leather-care-guide',
    title: 'The Complete Leather Furniture Care Guide',
    category: 'Buying Guides',
    excerpt:
      'Condition twice a year, keep it out of the sun, and other rules that double the life of leather seating.',
    img: '/images/unsplash-statement-chair.jpg',
    date: 'May 18, 2026',
    readTime: '8 min read',
    body: [
      'Good leather furniture ages like denim — if you treat it right. The two enemies are UV light and dry air.',
      'Wipe monthly with a barely-damp cloth, condition every six months, and keep pieces at least a meter from radiators.',
      'Small scratches? Rub gently with a clean finger — the natural oils in your skin will blend most surface marks away.',
    ],
  },
  {
    id: 'small-space-big-style',
    title: 'Small Space, Big Style: Furnishing Under 50m²',
    category: 'Furniture Trends',
    excerpt:
      'Loveseats over sofas, stacking chairs, and the staircase shelf that doubles as a room divider.',
    img: '/images/unsplash-loveseat.jpg',
    date: 'May 5, 2026',
    readTime: '5 min read',
    body: [
      'The small-space rule: every piece earns its footprint twice. A loveseat like the Ash Gray frees a full meter versus a standard sofa.',
      'Stackable dining chairs disappear when guests leave. Open shelving divides rooms without stealing light.',
      'And go vertical — a 160 cm display tower holds what three side tables would, on a quarter of the floor.',
    ],
  },
  {
    id: 'crafted-to-last',
    title: 'Inside Our Workshop: Why We Build Furniture to Outlive Trends',
    category: 'Company News',
    excerpt:
      'A look at the joinery, kiln-dried frames and 10-year warranty behind every Lifestyle Centre Furniture piece.',
    img: '/images/blog-crafted-to-last.jpg',
    date: 'Apr 22, 2026',
    readTime: '4 min read',
    body: [
      'Every Lifestyle Centre Furniture frame is kiln-dried hardwood, doweled and corner-blocked — no staples where it matters.',
      'That is why we back structural elements for ten years, and why our repair program will re-upholster rather than replace.',
      'Buy once, keep for decades. It is better for your home and much better for the planet.',
    ],
  },
]

export const reviewsByProduct: Record<string, Review[]> = {}
const sampleReviews: Omit<Review, 'id'>[] = [
  {
    author: 'Marcus T.',
    avatar: '/images/imgi_47_641664059_18445329520110619_6155493132320920800_n.webp',
    rating: 5,
    date: 'May 28, 2026',
    title: 'Even better in person',
    text: 'Photos do not do the finish justice. Solid, zero wobble, and the color is rich without being loud. Delivery was three days early.',
    verified: true,
  },
  {
    author: 'Elena R.',
    avatar: '/images/imgi_48_641017406_18445329529110619_3580627002990348626_n.webp',
    rating: 5,
    date: 'May 14, 2026',
    title: 'The centerpiece of my living room',
    text: 'I get asked about this piece every time someone visits. Comfortable for hours and the build quality feels far above the price.',
    verified: true,
    images: ['/images/imgi_31_649548577_18447380482110619_4966206646554508587_n.webp'],
  },
  {
    author: 'Jonas K.',
    avatar: '/images/imgi_49_639711244_18444929464110619_7296105861010649987_n.webp',
    rating: 4,
    date: 'Apr 30, 2026',
    title: 'Great quality, slow shipping',
    text: 'The product itself is a five. Took two weeks to arrive though, so plan ahead if you need it for a specific date.',
    verified: true,
  },
  {
    author: 'Priya S.',
    avatar: '/images/imgi_50_639436684_18444792223110619_8477453904873175156_n.webp',
    rating: 5,
    date: 'Apr 12, 2026',
    title: 'Worth every penny',
    text: 'Assembled in minutes, sits beautifully, and the material has held up perfectly with two cats in the house.',
    verified: false,
  },
  {
    author: 'Daniel M.',
    avatar: '/images/imgi_51_635083599_18444187936110619_5745644254630154178_n.webp',
    rating: 3,
    date: 'Mar 25, 2026',
    title: 'Good, but check the dimensions',
    text: 'Quality is excellent but it runs smaller than it looks online. Measure your space twice — the listed dimensions are accurate.',
    verified: true,
  },
]
for (const p of products) {
  reviewsByProduct[p.id] = sampleReviews
    .slice(0, 3 + ((p.id.length + p.reviewsCount) % 3))
    .map((r, i) => ({ ...r, id: `${p.id}-r${i}` }))
}

export const promoCodes: Record<string, { type: 'percent' | 'flat'; value: number; label: string }> = {
  LUXE10: { type: 'percent', value: 10, label: '10% off your order' },
  WELCOME15: { type: 'percent', value: 15, label: '15% off for new customers' },
  FREESHIP: { type: 'flat', value: 25, label: '$25 shipping credit' },
}

export const categories = [
  { name: 'CHAIR', value: 'Chair', icon: '/images/imgi_37_648706821_18446869333110619_105461612597674347_n.webp' },
  { name: 'SOFA', value: 'Sofa', icon: '/images/imgi_38_646137632_18446556163110619_2918551737041692970_n.webp' },
  { name: 'CABINET', value: 'Cabinet', icon: '/images/imgi_39_645756906_18446556151110619_731506615575879266_n.webp' },
  { name: 'WARDROBE', value: 'Wardrobe', icon: '/images/imgi_40_645734956_18446556175110619_8972280975654087081_n.webp' },
  { name: 'ARMCHAIR', value: 'Armchair', icon: '/images/imgi_41_643635595_18446288854110619_1721334968464293335_n.webp' },
]


export const brands = [
  { name: 'Boca do Lobo', img: '/assets/brand-1.webp', h: 'h-[64px]' },
  { name: 'Jonathan Adler', img: '/assets/brand-2.webp', h: 'h-[60px]' },
  { name: 'Outer', img: '/assets/brand-3.webp', h: 'h-[54px]' },
  { name: 'Ashley Homestore', img: '/assets/brand-4.webp', h: 'h-[54px]' },
  { name: 'Boca do Lobo Exclusive', img: '/assets/brand-5.webp', h: 'h-[48px]' },
]

// export const brands = [
//   { name: 'Boca do Lobo', img: '/images/imgi_42_643007030_18445581517110619_2168317210498940795_n.webp', h: 'h-[64px]' },
//   { name: 'Jonathan Adler', img: '/images/imgi_43_641418499_18445581526110619_1748634312482361542_n.webp', h: 'h-[60px]' },
//   { name: 'Outer', img: '/images/imgi_44_641251811_18445556002110619_4960874916118216334_n.webp', h: 'h-[54px]' },
//   { name: 'Ashley Homestore', img: '/images/imgi_45_641747395_18445556011110619_5457569522934135724_n.webp', h: 'h-[54px]' },
//   { name: 'Boca do Lobo Exclusive', img: '/images/imgi_46_643100115_18445555993110619_2941364544322115893_n.webp', h: 'h-[48px]' },
// ]

export const popularSearches = ['lounge chair', 'linen sofa', 'coffee table', 'bookshelf', 'boucle', 'dining set']

export const inspirationRooms = [
  {
    id: 'sunlit-living',
    title: 'The Sunlit Living Room',
    img: '/images/unsplash-living-room.jpg',
    productIds: ['linen-cloud-sofa', 'aurora-armchair', 'oslo-coffee-table'],
  },
  {
    id: 'gray-reading-nook',
    title: 'The Gray Reading Nook',
    img: '/images/unsplash-loveseat.jpg',
    productIds: ['ash-gray-loveseat', 'studio-bookshelf'],
  },
  {
    id: 'collectors-corner',
    title: "The Collector's Corner",
    img: '/images/unsplash-shelf.jpg',
    productIds: ['atelier-display-unit', 'ash-gray-loveseat'],
  },
]

export const TRACKING_STAGES = [
  'Order Placed',
  'Confirmed',
  'Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered',
] as const
