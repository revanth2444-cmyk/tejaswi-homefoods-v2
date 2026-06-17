import { ProductCategory, Review, Feature } from "./types";

// Hero Banner Image
export const HERO_IMAGE = "/src/assets/images/tejaswi_hero_banner_1781673888745.jpg";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "veg-pickles",
    title: "Veg Pickles",
    description: "Fiery, tangy, and deeply comforting. Prepared in small batches using premium cold-pressed oils, sun-dried local spices, and traditional aging techniques.",
    image: "/src/assets/images/veg_pickles_category_1781673908992.jpg",
    items: [
      "Tomato Pickle",
      "Gongura Pickle",
      "Ginger Pickle",
      "Lemon Pickle",
      "Pandu Mirchi Pickle",
      "Usirikaya Pickle"
    ]
  },
  {
    id: "non-veg-pickles",
    title: "Non-Veg Pickles",
    description: "Rich, aromatic, and packed with bold taste. Glistening tender meat cooked to a rich crispy finish, infused with our signature local spices.",
    image: "/src/assets/images/non_veg_pickles_category_1781673923069.jpg",
    items: [
      "Chicken Bone Pickle",
      "Chicken Boneless Pickle",
      "Prawns Pickle"
    ]
  },
  {
    id: "traditional-powders",
    title: "Traditional Powders",
    description: "Stone-ground local spices and roasted lentils. Sprinkle our premium powders over piping hot rice with ghee, or pair them with warm idlis.",
    image: "/src/assets/images/powders_category_1781673955621.jpg",
    items: [
      "Nalla Karam",
      "Kobbari Karam",
      "Karivepaku Karam",
      "Idly Karam",
      "Nuvvula Karam",
      "Palli Karam"
    ]
  },
  {
    id: "sweets-snacks",
    title: "Sweets & Snacks",
    description: "Crispy, melt-in-the-mouth, and jaggery-sweetened. Relish golden traditional goodies crafted to sweet perfection, invoking blissful nostalgia.",
    image: "/src/assets/images/sweets_snacks_category_1781673939366.jpg",
    items: [
      "Bellam Gavvalu",
      "Mitayi",
      "Ariselu",
      "Kajji Kayalu",
      "Pakam Varieties",
      "Mixture Varieties",
      "Pakoda Varieties"
    ]
  },
  {
    id: "batters",
    title: "Fresh Batters",
    description: "Stone-milled, perfectly fermented, and ready-to-pour. Bring home standard farm-fresh quality for effortlessly fluffy idlis and golden lacy dosas.",
    image: "/src/assets/images/batter_category_1781673978285.jpg",
    items: [
      "Dosa Batter",
      "Idly Batter",
      "Vada Batter"
    ]
  },
  {
    id: "laddus",
    title: "Ghee Laddus",
    description: "Delicately hand-rolled sweet spheres enriched with fragrant cow ghee, fine organic jaggery, toasted nuts, and aromatic cardamoms.",
    image: "/src/assets/images/laddus_category_1781673993336.jpg",
    items: [
      "Rava Laddu",
      "Boondi Laddu",
      "Kobbari Laddu",
      "Sunnundalu",
      "Nuvvula Undalu"
    ]
  }
];

export const FEATURES: Feature[] = [
  {
    id: "homemade",
    icon: "Home",
    title: "Homemade Recipes",
    description: "Time-tested ancestral recipes passed down through generations, prepared with extreme love and care."
  },
  {
    id: "ingredients",
    icon: "Leaf",
    title: "Fresh Ingredients",
    description: "Hand-picked organic spices, dry chilies, and clean stone-ground grains. 100% natural, with zero chemical preservatives."
  },
  {
    id: "taste",
    icon: "Heart",
    title: "Traditional Taste",
    description: "Experience the real authenticity of home cooking. True food traditions that revive fond grandmotherly memories."
  },
  {
    id: "satisfaction",
    icon: "Star",
    title: "Customer Satisfaction",
    description: "Flawless reputation with a highly celebrated 5.0-star Google rating from local food lovers."
  },
  {
    id: "hygiene",
    icon: "ShieldCheck",
    title: "Hygienic Preparation",
    description: "Conducted under absolute cleanliness protocol. Prepared in micro-batches in a fully sanitized home kitchen environment."
  },
  {
    id: "packaging",
    icon: "Package",
    title: "Quality Packaging",
    description: "Airtight high-retention sealing that guarantees intact leak-proof transport and long-lasting freshness."
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev1",
    name: "Srinivas Rao",
    rating: 5,
    text: "Excellent homemade taste and quality. The Non-Veg chicken pickle is a masterclass in flavor—perfectly spiced and incredibly tender. Will be ordering regularly!",
    location: "Vijayawada"
  },
  {
    id: "rev2",
    name: "Ananya Reddy",
    rating: 5,
    text: "The Bellam Gavvalu and Ariselu brought back my childhood! So crunchy, fresh, and sweetened just right without any artificial heavy syrups. Great service on WhatsApp too.",
    location: "Guntur"
  },
  {
    id: "rev3",
    name: "Priya K.",
    rating: 5,
    text: "Highly recommended for traditional foods. Their stone-ground Idly Karam and Dosa batter make my weekday breakfasts so easy, hygienic, and phenomenally delicious.",
    location: "Vijayawada"
  }
];

export const GALLERY_IMAGES = [
  {
    url: "/src/assets/images/tejaswi_hero_banner_1781673888745.jpg",
    title: "Traditional Kitchen Prep",
    size: "col-span-2 row-span-2"
  },
  {
    url: "/src/assets/images/veg_pickles_category_1781673908992.jpg",
    title: "Spicy Tangy Mango Pickles",
    size: "col-span-1 row-span-1"
  },
  {
    url: "/src/assets/images/non_veg_pickles_category_1781673923069.jpg",
    title: "Premium Chicken Pickles",
    size: "col-span-1 row-span-2"
  },
  {
    url: "/src/assets/images/sweets_snacks_category_1781673939366.jpg",
    title: "Golden Handcrafted Sweets",
    size: "col-span-1 row-span-1"
  },
  {
    url: "/src/assets/images/powders_category_1781673955621.jpg",
    title: "Aromatic Spice Powders",
    size: "col-span-1 row-span-1"
  },
  {
    url: "/src/assets/images/laddus_category_1781673993336.jpg",
    title: "Traditional Ghee Laddus",
    size: "col-span-1 row-span-1"
  }
];
