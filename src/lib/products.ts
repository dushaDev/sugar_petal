export type CategorySlug = "cakes" | "cupcakes" | "cookies";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  subcategory: string;
  description: string;
  price: string;
  priceNote: string;
  image: string;
  badge?: string;
  featured?: boolean;
};

export const categoryList = [
  {
    slug: "cakes" as const,
    name: "Cakes",
    tagline: "For the moments you will remember",
    description:
      "Birthday cakes, wedding centrepieces and fully customized designs, baked fresh for your celebration.",
    image: "/images/category-cakes.jpg",
    subcategories: ["Birthday Cakes", "Wedding Cakes", "Customized Cakes"],
  },
  {
    slug: "cupcakes" as const,
    name: "Cupcakes",
    tagline: "Little bites of happiness",
    description:
      "Soft, beautifully decorated cupcakes in chocolate, vanilla and custom designs for parties and gifting.",
    image: "/images/category-cupcakes.jpg",
    subcategories: [
      "Chocolate Cupcakes",
      "Vanilla Cupcakes",
      "Customized Cupcakes",
    ],
  },
  {
    slug: "cookies" as const,
    name: "Cookies",
    tagline: "Made for sharing",
    description:
      "Chocolate chip, buttery classics and assorted cookie boxes with crisp edges and soft centres.",
    image: "/images/category-cookies.jpg",
    subcategories: [
      "Chocolate Chip Cookies",
      "Butter Cookies",
      "Assorted Cookies",
    ],
  },
];

export const products: Product[] = [
  {
    slug: "bloom-birthday-cake",
    name: "Bloom Birthday Cake",
    category: "cakes",
    subcategory: "Birthday Cakes",
    description:
      "A soft vanilla sponge layered with strawberry cream and finished with hand-piped buttercream blooms.",
    price: "Rs. 4,500",
    priceNote: "Serves 10–12",
    image: "/images/cake-birthday.jpg",
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "chocolate-fudge-celebration-cake",
    name: "Chocolate Fudge Celebration Cake",
    category: "cakes",
    subcategory: "Birthday Cakes",
    description:
      "Rich cocoa sponge, silky dark-chocolate ganache and a glossy drip finish for chocolate lovers.",
    price: "Rs. 4,800",
    priceNote: "Serves 10–12",
    image: "/images/cake-chocolate.jpg",
    badge: "Customer favourite",
  },
  {
    slug: "ivory-rose-wedding-cake",
    name: "Ivory Rose Wedding Cake",
    category: "cakes",
    subcategory: "Wedding Cakes",
    description:
      "A graceful tiered centrepiece dressed in ivory buttercream and handcrafted sugar roses, tailored to your palette.",
    price: "Rs. 28,000",
    priceNote: "Serves 30–40",
    image: "/images/cake-wedding-rose.jpg",
  },
  {
    slug: "berry-cascade-wedding-cake",
    name: "Berry Cascade Wedding Cake",
    category: "cakes",
    subcategory: "Wedding Cakes",
    description:
      "Elegant tiers with soft piped textures and luscious berries, designed as a romantic reception centrepiece.",
    price: "Rs. 32,000",
    priceNote: "Serves 40–50",
    image: "/images/cake-wedding-berry.jpg",
  },
  {
    slug: "your-story-custom-cake",
    name: "Your Story Custom Cake",
    category: "cakes",
    subcategory: "Customized Cakes",
    description:
      "Share your theme, colours and ideas, and we will shape a one-of-a-kind cake around your celebration.",
    price: "Rs. 6,500",
    priceNote: "Serves 10–15",
    image: "/images/cake-custom.jpg",
    badge: "Made for you",
    featured: true,
  },
  {
    slug: "double-chocolate-cupcakes",
    name: "Double Chocolate Cupcakes",
    category: "cupcakes",
    subcategory: "Chocolate Cupcakes",
    description:
      "Deep chocolate cupcakes crowned with whipped chocolate ganache and a dark cookie crumb.",
    price: "Rs. 2,400",
    priceNote: "Box of 6",
    image: "/images/cupcakes-chocolate.jpg",
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "chocolate-mint-cupcakes",
    name: "Chocolate Mint Cupcakes",
    category: "cupcakes",
    subcategory: "Chocolate Cupcakes",
    description:
      "Moist cocoa cupcakes topped with cool mint buttercream and a dark chocolate button.",
    price: "Rs. 2,500",
    priceNote: "Box of 6",
    image: "/images/cupcakes-mint.jpg",
  },
  {
    slug: "vanilla-confetti-cupcakes",
    name: "Vanilla Confetti Cupcakes",
    category: "cupcakes",
    subcategory: "Vanilla Cupcakes",
    description:
      "Light vanilla bean cupcakes with creamy swirls and a cheerful sprinkle of colour in every bite.",
    price: "Rs. 2,200",
    priceNote: "Box of 6",
    image: "/images/cupcakes-vanilla.jpg",
  },
  {
    slug: "custom-celebration-cupcakes",
    name: "Custom Celebration Cupcakes",
    category: "cupcakes",
    subcategory: "Customized Cupcakes",
    description:
      "Pick your colours, toppers and message for a batch of cupcakes that matches your party theme.",
    price: "Rs. 2,800",
    priceNote: "Box of 6",
    image: "/images/cupcakes-custom.jpg",
    badge: "Made for you",
  },
  {
    slug: "classic-chocolate-chip-cookies",
    name: "Classic Chocolate Chip Cookies",
    category: "cookies",
    subcategory: "Chocolate Chip Cookies",
    description:
      "Golden-edged, soft-centred cookies packed with generous chocolate chips in every bite.",
    price: "Rs. 1,800",
    priceNote: "Box of 10",
    image: "/images/cookies-classic.jpg",
    badge: "Bestseller",
    featured: true,
  },
  {
    slug: "choc-chunk-sea-salt-cookies",
    name: "Choc Chunk Sea Salt Cookies",
    category: "cookies",
    subcategory: "Chocolate Chip Cookies",
    description:
      "Thick bakery-style cookies loaded with chocolate chunks and a delicate pinch of sea salt.",
    price: "Rs. 2,000",
    priceNote: "Box of 8",
    image: "/images/cookies-chunk.jpg",
  },
  {
    slug: "golden-butter-cookies",
    name: "Golden Butter Cookies",
    category: "cookies",
    subcategory: "Butter Cookies",
    description:
      "Buttery, melt-in-the-mouth cookies with crisp edges and a delicate vanilla finish.",
    price: "Rs. 1,600",
    priceNote: "Box of 12",
    image: "/images/cookies-butter.jpg",
  },
  {
    slug: "assorted-cookie-box",
    name: "Assorted Cookie Box",
    category: "cookies",
    subcategory: "Assorted Cookies",
    description:
      "A little bit of everything: chocolate chip, butter and chocolate chunk favourites in one sharing box.",
    price: "Rs. 2,200",
    priceNote: "Box of 12",
    image: "/images/cookies-assorted.jpg",
  },
];

export const flavourOptions: Record<CategorySlug, string[]> = {
  cakes: [
    "Chocolate",
    "Vanilla",
    "Strawberry",
    "Red Velvet",
    "Butter",
    "Fruit Cake",
    "Other / Surprise me",
  ],
  cupcakes: [
    "Chocolate",
    "Vanilla",
    "Red Velvet",
    "Lemon",
    "Cookies & Cream",
    "Other / Surprise me",
  ],
  cookies: [
    "Chocolate Chip",
    "Butter",
    "Assorted",
    "Oat & Raisin",
    "Other / Surprise me",
  ],
};

export function getProductBySlug(slug: string | null) {
  if (!slug) return undefined;
  return products.find((product) => product.slug === slug);
}
