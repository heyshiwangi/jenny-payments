export type PlatformStat = {
  name: string;
  saved: number;
  count: number;
};

export type LogEntry = {
  time: string;
  platform: string;
  action: string;
  delta: number | null;
  type: "saving" | "miss" | "system";
};

export type Coupon = {
  platform: "zomato" | "blinkit" | "swiggy" | "zepto" | "others";
  code: string;
  desc: string;
  saving: string;
  expiry: string;
  uses: number;
  badge: "" | "HOT";
  featured: boolean;
};

export type Product = {
  name: string;
  size: string;
  price: number;
  mrp: number;
  disc: string;
  e: string;
};

export const platforms: PlatformStat[] = [
  { name: "ZOMATO", saved: 680, count: 12 },
  { name: "BLINKIT", saved: 520, count: 9 },
  { name: "SWIGGY", saved: 390, count: 7 },
  { name: "ZEPTO", saved: 180, count: 3 },
  { name: "INSTAMART", saved: 77, count: 1 },
];

export const logs: LogEntry[] = [
  {
    time: "14:23:07",
    platform: "ZOMATO",
    action: "Applied ZOMATO20 → ₹80 off ₹400 order",
    delta: 80,
    type: "saving",
  },
  {
    time: "14:05:44",
    platform: "BLINKIT",
    action: "No valid code found. Passed through.",
    delta: 0,
    type: "miss",
  },
  {
    time: "13:51:22",
    platform: "SWIGGY",
    action: "Applied SWIG50 → ₹120 off ₹600 order",
    delta: 120,
    type: "saving",
  },
  {
    time: "13:30:09",
    platform: "ZOMATO",
    action: "Applied HDFC10 card offer → ₹45 off ₹450",
    delta: 45,
    type: "saving",
  },
  {
    time: "12:48:55",
    platform: "ZEPTO",
    action: "Applied ZEPTO15 → ₹37 off ₹248 order",
    delta: 37,
    type: "saving",
  },
  {
    time: "12:20:31",
    platform: "BLINKIT",
    action: "Applied BLK100 → ₹100 off ₹799 order",
    delta: 100,
    type: "saving",
  },
  {
    time: "11:55:03",
    platform: "INSTAMART",
    action: "Applied INSTA77 → ₹77 off ₹500 order",
    delta: 77,
    type: "saving",
  },
  {
    time: "11:22:44",
    platform: "SWIGGY",
    action: "Coupon SWIG30 expired. Fallback failed.",
    delta: 0,
    type: "miss",
  },
  {
    time: "10:47:18",
    platform: "ZOMATO",
    action: "Applied ZNEW200 → ₹200 off ₹1200 order",
    delta: 200,
    type: "saving",
  },
  {
    time: "10:15:00",
    platform: "SYSTEM",
    action: "Jenny woke up. Scanning coupon APIs...",
    delta: null,
    type: "system",
  },
  {
    time: "10:15:04",
    platform: "SYSTEM",
    action: "Loaded 23 active coupons across 5 platforms.",
    delta: null,
    type: "system",
  },
  {
    time: "09:50:22",
    platform: "BLINKIT",
    action: "Applied BLKNEW → ₹69 off ₹460 order",
    delta: 69,
    type: "saving",
  },
  {
    time: "09:30:05",
    platform: "ZOMATO",
    action: "Applied HDFC10 → ₹55 off ₹550 order",
    delta: 55,
    type: "saving",
  },
  {
    time: "09:12:44",
    platform: "SWIGGY",
    action: "Applied SWGOLD → ₹90 off ₹900 order",
    delta: 90,
    type: "saving",
  },
  {
    time: "08:55:33",
    platform: "ZEPTO",
    action: "No valid code. Order passed through.",
    delta: 0,
    type: "miss",
  },
  {
    time: "08:30:00",
    platform: "SYSTEM",
    action: "Day start. Fund tracking begun.",
    delta: null,
    type: "system",
  },
];

export const coupons: Coupon[] = [
  {
    platform: "zomato",
    code: "ZNEW200",
    desc: "₹200 off on orders above ₹799. New users on Zomato Gold.",
    saving: "₹200",
    expiry: "3 days left",
    uses: 87,
    badge: "HOT",
    featured: true,
  },
  {
    platform: "swiggy",
    code: "SWIG50",
    desc: "50% off up to ₹120. Minimum order ₹299.",
    saving: "₹120",
    expiry: "5 days left",
    uses: 62,
    badge: "HOT",
    featured: false,
  },
  {
    platform: "blinkit",
    code: "BLK100",
    desc: "₹100 off on first 3 grocery orders above ₹699.",
    saving: "₹100",
    expiry: "7 days left",
    uses: 45,
    badge: "HOT",
    featured: false,
  },
  {
    platform: "swiggy",
    code: "SWGOLD",
    desc: "10% off up to ₹90. Swiggy One members only.",
    saving: "₹90",
    expiry: "12 days left",
    uses: 71,
    badge: "HOT",
    featured: false,
  },
  {
    platform: "zomato",
    code: "ZOMATO20",
    desc: "20% off up to ₹80. All restaurants.",
    saving: "₹80",
    expiry: "Today only",
    uses: 93,
    badge: "HOT",
    featured: false,
  },
  {
    platform: "others",
    code: "HDFC10",
    desc: "10% off up to ₹75 with HDFC credit cards.",
    saving: "₹75",
    expiry: "End of month",
    uses: 34,
    badge: "",
    featured: false,
  },
  {
    platform: "blinkit",
    code: "BLKNEW",
    desc: "₹69 off for new Blinkit users. Min ₹399.",
    saving: "₹69",
    expiry: "4 days left",
    uses: 56,
    badge: "",
    featured: false,
  },
  {
    platform: "zomato",
    code: "HDFC10",
    desc: "HDFC bank 10% off, max ₹55.",
    saving: "₹55",
    expiry: "End of month",
    uses: 28,
    badge: "",
    featured: false,
  },
  {
    platform: "zepto",
    code: "ZEPTO15",
    desc: "15% off, up to ₹37. Min order ₹199.",
    saving: "₹37",
    expiry: "8 days left",
    uses: 41,
    badge: "",
    featured: false,
  },
  {
    platform: "others",
    code: "INSTA77",
    desc: "₹77 off on first Instamart order above ₹499.",
    saving: "₹77",
    expiry: "6 days left",
    uses: 19,
    badge: "",
    featured: false,
  },
  {
    platform: "swiggy",
    code: "SWIG30",
    desc: "30% off up to ₹90. Min order ₹399.",
    saving: "₹90",
    expiry: "2 days left",
    uses: 55,
    badge: "",
    featured: false,
  },
  {
    platform: "zepto",
    code: "ZETPRO",
    desc: "₹50 off on Zepto Pro subscription orders.",
    saving: "₹50",
    expiry: "15 days left",
    uses: 22,
    badge: "",
    featured: false,
  },
];

export const bkDeals: Product[] = [
  { name: "Amul Butter", size: "500g", price: 265, mrp: 285, disc: "7%", e: "🧈" },
  { name: "Parle-G", size: "800g", price: 99, mrp: 120, disc: "17%", e: "🍪" },
  { name: "Coca-Cola", size: "2L", price: 89, mrp: 95, disc: "6%", e: "🥤" },
  {
    name: "Aashirvaad Atta",
    size: "5kg",
    price: 225,
    mrp: 249,
    disc: "10%",
    e: "🌾",
  },
  { name: "Lay's Classic", size: "4×50g", price: 80, mrp: 100, disc: "20%", e: "🍟" },
  { name: "Tropicana OJ", size: "1L", price: 99, mrp: 115, disc: "14%", e: "🍊" },
];

export const bkVeggies: Product[] = [
  { name: "Tomatoes", size: "500g", price: 29, mrp: 39, disc: "25%", e: "🍅" },
  { name: "Onions", size: "1kg", price: 35, mrp: 45, disc: "22%", e: "🧅" },
  { name: "Spinach", size: "250g", price: 22, mrp: 28, disc: "21%", e: "🥬" },
  { name: "Broccoli", size: "500g", price: 65, mrp: 80, disc: "19%", e: "🥦" },
];

export const bkDairy: Product[] = [
  {
    name: "Mother Dairy Milk",
    size: "1L",
    price: 68,
    mrp: 72,
    disc: "5%",
    e: "🥛",
  },
  { name: "Amul Paneer", size: "200g", price: 90, mrp: 102, disc: "12%", e: "🧀" },
  {
    name: "Eggs (White)",
    size: "12 pcs",
    price: 79,
    mrp: 90,
    disc: "12%",
    e: "🥚",
  },
  { name: "Curd", size: "400g", price: 42, mrp: 48, disc: "12%", e: "🍶" },
];

export const bkSnacks: Product[] = [
  { name: "Pringles Original", size: "134g", price: 149, mrp: 180, disc: "17%", e: "🫙" },
  { name: "Haldiram Bhujia", size: "400g", price: 115, mrp: 135, disc: "14%", e: "🌶️" },
  { name: "Maggi 2-min Noodles", size: "12 pack", price: 132, mrp: 150, disc: "12%", e: "🍜" },
  { name: "KitKat Slab", size: "50g", price: 45, mrp: 55, disc: "18%", e: "🍫" },
];

export type BlinkitCategory = {
  name: string;
  icon: string;
};

export const bkCategories: BlinkitCategory[] = [
  { name: "Vegetables & Fruits", icon: "🥦" },
  { name: "Dairy & Bakery", icon: "🥛" },
  { name: "Munchies", icon: "🍿" },
  { name: "Cold Drinks", icon: "🥤" },
  { name: "Instant Food", icon: "🍜" },
  { name: "Breakfast", icon: "🥣" },
  { name: "Sweet Tooth", icon: "🍭" },
  { name: "Bakery", icon: "🍞" },
  { name: "Tea & Coffee", icon: "☕" },
  { name: "Personal Care", icon: "🧴" },
  { name: "Baby Care", icon: "👶" },
  { name: "Home & Office", icon: "🏠" },
];

export const jennyFaces = {
  idle:
    "\n  ╔═══════════════╗\n  ║  ┌─────────┐  ║\n  ║  │ ◉     ◉ │  ║\n  ║  │    ▲    │  ║\n  ║  │  ╰───╯  │  ║\n  ║  └─────────┘  ║\n  ║  JENNY  v0.1  ║\n  ╚═══════════════╝",
  scan:
    "\n  ╔═══════════════╗\n  ║  ┌─────────┐  ║\n  ║  │ ◈     ◈ │  ║\n  ║  │    ▲    │  ║\n  ║  │  ≋≋≋≋≋  │  ║\n  ║  └─────────┘  ║\n  ║  SCANNING...  ║\n  ╚═══════════════╝",
  saved:
    "\n  ╔═══════════════╗\n  ║  ┌─────────┐  ║\n  ║  │ ★     ★ │  ║\n  ║  │    ▲    │  ║\n  ║  │  ╰▽▽▽╯  │  ║\n  ║  └─────────┘  ║\n  ║  ₹ SAVED ₹   ║\n  ╚═══════════════╝",
} as const;

