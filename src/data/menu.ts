export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceDouble?: number;
  priceLarge?: number;
  category: string;
  image: string;
  badge?: string;
  variant?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  icon: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "appetizers",
    name: "Appetizers",
    icon: "🍗",
    items: [
      {
        id: "buffalo-wings",
        name: "Buffalo Wings",
        description: "Crispy wings tossed in our signature spicy buffalo sauce",
        price: 690,
        category: "appetizers",
        image: "/menu/buffalo-wings.jpg",
        badge: "Popular",
      },
      {
        id: "bbq-wings",
        name: "BBQ Wings",
        description: "Smoky, tangy BBQ glazed wings with a caramelized finish",
        price: 690,
        category: "appetizers",
        image: "/menu/bbq-wings.jpg",
      },
      {
        id: "thai-sweet-chilli-wings",
        name: "Thai Sweet Chilli Wings",
        description: "Sweet and spicy Thai chilli glazed wings with sesame",
        price: 690,
        category: "appetizers",
        image: "/menu/thai-wings.jpg",
      },
      {
        id: "tenders",
        name: "Tenders",
        description: "Golden crispy chicken tenders served with signature dip",
        price: 540,
        category: "appetizers",
        image: "/menu/tenders.jpg",
        badge: "Best Seller",
      },
      {
        id: "tender-platter",
        name: "Tender Platter",
        description:
          "Loaded platter with tenders, fries, toast and dipping sauces",
        price: 1490,
        category: "appetizers",
        image: "/menu/tender-platter.jpg",
      },
    ],
  },
  {
    id: "fries",
    name: "Fries",
    icon: "🍟",
    items: [
      {
        id: "fries-plain",
        name: "Fries",
        description: "Classic golden fries - Plain or Masala seasoned",
        price: 240,
        category: "fries",
        image: "/menu/fries.jpg",
        variant: "Plain/Masala",
      },
      {
        id: "loaded-fries",
        name: "Loaded Fries",
        description:
          "Topped with cheese sauce, jalapeños and signature drizzle",
        price: 890,
        category: "fries",
        image: "/menu/loaded-fries.jpg",
        badge: "Must Try",
      },
      {
        id: "curly-fries",
        name: "Curly Fries",
        description: "Seasoned spiral-cut crispy curly fries",
        price: 390,
        category: "fries",
        image: "/menu/curly-fries.jpg",
      },
      {
        id: "waffle-fries",
        name: "Waffle Fries",
        description: "Crispy lattice-cut waffle fries with perfect crunch",
        price: 390,
        category: "fries",
        image: "/menu/waffle-fries.jpg",
      },
      {
        id: "potato-wedges",
        name: "Potato Wedges",
        description:
          "Thick-cut seasoned potato wedges, crispy outside, fluffy inside",
        price: 390,
        category: "fries",
        image: "/menu/wedges.jpg",
      },
      {
        id: "long-bois-fries",
        name: "Long Bois Fries",
        description: "Japanese-style long fries with rich seasoning",
        price: 490,
        category: "fries",
        image: "/menu/long-bois.jpg",
        badge: "Unique",
      },
    ],
  },
  {
    id: "shapack-sandos",
    name: "Shapack Sandos",
    icon: "🥪",
    items: [
      {
        id: "dijon-don",
        name: "Dijon Don",
        description:
          "Fried crispy chicken, lettuce, fried onion, sautéed mushrooms, dijon sauce & brioche bread",
        price: 990,
        category: "shapack-sandos",
        image: "/menu/dijon-don.jpg",
      },
      {
        id: "jojo",
        name: "JoJo",
        description:
          "Fried crispy chicken, lettuce, jalapeño sauce, jalapeño slices & brioche bread",
        price: 990,
        category: "shapack-sandos",
        image: "/menu/jojo.jpg",
      },
      {
        id: "chitotley",
        name: "Chitotley",
        description:
          "Fried crispy chicken, lettuce, smoky sweet onion marmalade, chipotle & signature sauce, brioche bread",
        price: 1190,
        category: "shapack-sandos",
        image: "/menu/chitotley.jpg",
        badge: "Chef's Pick",
      },
      {
        id: "bacon-drip",
        name: "Bacon Drip",
        description:
          "Fried crispy chicken, lettuce, signature sauce, gherkin, turkey bacon & brioche bread",
        price: 1190,
        category: "shapack-sandos",
        image: "/menu/bacon-drip.jpg",
      },
    ],
  },
  {
    id: "og-burgers",
    name: "OG Burgers",
    icon: "🍔",
    items: [
      {
        id: "real-tot",
        name: "Real TOT",
        description:
          "Double Australian beef patty, American cheese slice, OG sauce, sun-dried tomatoes, potato bun",
        price: 800,
        priceDouble: 1150,
        category: "og-burgers",
        image: "/menu/real-tot.jpg",
        badge: "Signature",
      },
      {
        id: "jammy-jack",
        name: "Jammy Jack",
        description:
          "Double Australian beef patty, American cheese slice, gangsta sauce, smoky sweet bacon jam",
        price: 800,
        priceDouble: 1090,
        category: "og-burgers",
        image: "/menu/jammy-jack.jpg",
      },
      {
        id: "shroomster",
        name: "Shroomster",
        description:
          "Double Australian beef patty, American cheese slice, creamy aioli, shroom sauce",
        price: 800,
        priceDouble: 1090,
        category: "og-burgers",
        image: "/menu/shroomster.jpg",
      },
      {
        id: "mini-tot",
        name: "Mini TOT",
        description:
          "Flat mini burgers & panini pressed (x8) - Beef/Chicken/Half'n'Half",
        price: 1590,
        category: "og-burgers",
        image: "/menu/mini-tot.jpg",
        badge: "Sharing",
      },
    ],
  },
  {
    id: "shakes",
    name: "Special Shakes",
    icon: "🥤",
    items: [
      {
        id: "lotus-shake",
        name: "Lotus",
        description: "Creamy Biscoff lotus shake with cookie crumbles",
        price: 790,
        category: "shakes",
        image: "/menu/lotus-shake.jpg",
      },
      {
        id: "oreo-shake",
        name: "Oreo",
        description: "Classic Oreo milkshake with cookie chunks",
        price: 790,
        category: "shakes",
        image: "/menu/oreo-shake.jpg",
      },
      {
        id: "sberry-cheesecake",
        name: "S.Berry Cheesecake",
        description: "Strawberry cheesecake flavored indulgence",
        price: 790,
        category: "shakes",
        image: "/menu/sberry-shake.jpg",
      },
      {
        id: "nutella-brownie",
        name: "Nutella Brownie",
        description: "Rich Nutella and brownie chunks blended to perfection",
        price: 790,
        category: "shakes",
        image: "/menu/nutella-shake.jpg",
        badge: "Fan Favorite",
      },
      {
        id: "peanut-butter",
        name: "Peanut Butter",
        description: "Creamy peanut butter shake for PB lovers",
        price: 790,
        category: "shakes",
        image: "/menu/pb-shake.jpg",
      },
      {
        id: "hazelnut-frappe",
        name: "Hazelnut Frappe",
        description: "Chilled hazelnut coffee frappe",
        price: 790,
        category: "shakes",
        image: "/menu/hazelnut-frappe.jpg",
      },
    ],
  },
  {
    id: "signature-sips",
    name: "Signature Sips",
    icon: "🧃",
    items: [
      {
        id: "blue-voltage",
        name: "Blue Voltage",
        description: "Electric blue citrus refresher",
        price: 350,
        category: "signature-sips",
        image: "/menu/blue-voltage.jpg",
        badge: "Refreshing",
      },
      {
        id: "sunset-passion",
        name: "Sunset Passion",
        description: "Tropical passion fruit sunset blend",
        price: 350,
        category: "signature-sips",
        image: "/menu/sunset-passion.jpg",
      },
      {
        id: "kiwi-drift",
        name: "Kiwi Drift",
        description: "Fresh kiwi infused cooler",
        price: 350,
        category: "signature-sips",
        image: "/menu/kiwi-drift.jpg",
      },
      {
        id: "apple-volt",
        name: "Apple Volt",
        description: "Crisp green apple energy refresher",
        price: 350,
        category: "signature-sips",
        image: "/menu/apple-volt.jpg",
      },
      {
        id: "berry-spritz",
        name: "Berry Spritz",
        description: "Mixed berry sparkling refresher",
        price: 350,
        category: "signature-sips",
        image: "/menu/berry-spritz.jpg",
      },
    ],
  },
  {
    id: "drinks",
    name: "Drinks",
    icon: "🥤",
    items: [
      {
        id: "fanta",
        name: "Fanta",
        description: "Classic orange Fanta",
        price: 150,
        category: "drinks",
        image: "/menu/fanta.jpg",
      },
      {
        id: "sprite",
        name: "Sprite",
        description: "Refreshing lemon-lime soda",
        price: 150,
        category: "drinks",
        image: "/menu/sprite.jpg",
      },
      {
        id: "coke",
        name: "Coke",
        description: "Classic Coca-Cola",
        price: 150,
        category: "drinks",
        image: "/menu/coke.jpg",
      },
      {
        id: "diet-coke",
        name: "Diet Coke",
        description: "Sugar-free Coca-Cola",
        price: 150,
        category: "drinks",
        image: "/menu/diet-coke.jpg",
      },
      {
        id: "diet-sprite",
        name: "Diet Sprite",
        description: "Sugar-free Sprite",
        price: 150,
        category: "drinks",
        image: "/menu/diet-sprite.jpg",
      },
      {
        id: "water",
        name: "Water",
        description: "Mineral water",
        price: 50,
        category: "drinks",
        image: "/menu/water.jpg",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    icon: "🍰",
    items: [
      {
        id: "lotus-bar-small",
        name: "Lotus Bar",
        description: "Decadent Biscoff lotus dessert bar",
        price: 1090,
        priceLarge: 1990,
        category: "desserts",
        image: "/menu/lotus-bar.jpg",
        badge: "Sweet Treat",
      },
      {
        id: "fudge-bar",
        name: "Fudge Bar",
        description: "Rich chocolate fudge brownie bar",
        price: 990,
        priceLarge: 1890,
        category: "desserts",
        image: "/menu/fudge-bar.jpg",
      },
    ],
  },
  {
    id: "add-ons",
    name: "Add-Ons",
    icon: "➕",
    items: [
      {
        id: "jalapeno",
        name: "Jalapeño",
        description: "Spicy jalapeño slices",
        price: 50,
        category: "add-ons",
        image: "/menu/jalapeno.jpg",
      },
      {
        id: "mushroom",
        name: "Mushroom",
        description: "Sautéed mushrooms",
        price: 50,
        category: "add-ons",
        image: "/menu/mushroom.jpg",
      },
      {
        id: "cheese-slice",
        name: "Cheese Slice",
        description: "American cheese slice",
        price: 50,
        category: "add-ons",
        image: "/menu/cheese.jpg",
      },
      {
        id: "pickle",
        name: "Pickle",
        description: "Tangy pickle slices",
        price: 50,
        category: "add-ons",
        image: "/menu/pickle.jpg",
      },
      {
        id: "lettuce",
        name: "Lettuce",
        description: "Fresh crispy lettuce",
        price: 50,
        category: "add-ons",
        image: "/menu/lettuce.jpg",
      },
      {
        id: "chicken-fillet",
        name: "Chicken Fillet",
        description: "Extra crispy chicken fillet",
        price: 290,
        category: "add-ons",
        image: "/menu/chicken-fillet.jpg",
      },
      {
        id: "patty-cheese",
        name: "Patty & Cheese",
        description: "Extra beef patty with cheese",
        price: 290,
        category: "add-ons",
        image: "/menu/patty-cheese.jpg",
      },
      {
        id: "bacon-jam",
        name: "Bacon Jam",
        description: "Sweet smoky bacon jam",
        price: 290,
        category: "add-ons",
        image: "/menu/bacon-jam.jpg",
      },
      {
        id: "onion-marmalade",
        name: "Onion Marmalade",
        description: "Caramelized onion marmalade",
        price: 290,
        category: "add-ons",
        image: "/menu/onion-marmalade.jpg",
      },
      {
        id: "turkey-bacon",
        name: "Turkey Bacon",
        description: "Crispy turkey bacon strips",
        price: 290,
        category: "add-ons",
        image: "/menu/turkey-bacon.jpg",
      },
    ],
  },
  {
    id: "dips",
    name: "Dips",
    icon: "🫕",
    items: [
      {
        id: "dijon-sauce",
        name: "Dijon Sauce",
        description: "Creamy dijon mustard sauce",
        price: 99,
        category: "dips",
        image: "/menu/dijon-sauce.jpg",
      },
      {
        id: "creamy-aioli",
        name: "Creamy Aioli",
        description: "Rich garlic aioli",
        price: 99,
        category: "dips",
        image: "/menu/aioli.jpg",
      },
      {
        id: "jalapeno-sauce",
        name: "Jalapeño Sauce",
        description: "Spicy jalapeño sauce",
        price: 99,
        category: "dips",
        image: "/menu/jalapeno-sauce.jpg",
      },
      {
        id: "gangsta-sauce",
        name: "Gangsta Sauce",
        description: "TOT's signature gangsta sauce",
        price: 99,
        category: "dips",
        image: "/menu/gangsta-sauce.jpg",
        badge: "Signature",
      },
      {
        id: "chipotle-sauce",
        name: "Chipotle Sauce",
        description: "Smoky chipotle sauce",
        price: 99,
        category: "dips",
        image: "/menu/chipotle-sauce.jpg",
      },
    ],
  },
];

export const mealDeals = [
  {
    id: "meal-1",
    name: "Make It A Meal #1",
    price: 290,
    description: "With Fries & Drink",
    icon: "🍟🥤",
  },
  {
    id: "meal-2",
    name: "Make It A Meal #2",
    price: 490,
    description: "With Fries & Signature Sip",
    icon: "🍟🧃",
  },
];

export const upgradeOptions = [
  { name: "Curly Fries", price: 100 },
  { name: "Potato Wedges", price: 100 },
  { name: "Waffle Fries", price: 100 },
];

export const featuredItems = [
  menuData[3].items[0], // Real TOT
  menuData[2].items[2], // Chitotley
  menuData[0].items[3], // Tenders
  menuData[1].items[1], // Loaded Fries
  menuData[4].items[3], // Nutella Brownie Shake
  menuData[0].items[0], // Buffalo Wings
];

// Category icons for the menu
export const categoryEmojis: Record<string, string> = {
  appetizers: "🍗",
  fries: "🍟",
  "shapack-sandos": "🥪",
  "og-burgers": "🍔",
  shakes: "🥤",
  "signature-sips": "🧃",
  drinks: "🥤",
  desserts: "🍰",
  "add-ons": "➕",
  dips: "🫕",
};
