export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: "tops" | "bottoms" | "outerwear" | "accessories"
  colors: {
    name: string
    hex: string
  }[]
  sizes: string[]
  image: string
  model3d?: string
  featured?: boolean
}

export const products: Product[] = [
  {
    id: "classic-tee",
    name: "Classic Cotton Tee",
    description: "Premium 100% organic cotton t-shirt with a relaxed fit. Perfect for everyday wear.",
    price: 49,
    category: "tops",
    colors: [
      { name: "White", hex: "#FFFFFF" },
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1E3A8A" },
      { name: "Sage", hex: "#9CA3AF" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "/white-cotton-tshirt-on-model.jpg",
    featured: true,
  },
  {
    id: "denim-jacket",
    name: "Vintage Denim Jacket",
    description: "Classic denim jacket with a vintage wash. Features button closure and chest pockets.",
    price: 129,
    category: "outerwear",
    colors: [
      { name: "Light Wash", hex: "#A4C2D4" },
      { name: "Dark Wash", hex: "#2C3E50" },
      { name: "Black", hex: "#1A1A1A" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "/denim-jacket-vintage-wash.jpg",
    featured: true,
  },
  {
    id: "slim-jeans",
    name: "Slim Fit Jeans",
    description: "Modern slim fit jeans with stretch denim for comfort. Five-pocket styling.",
    price: 89,
    category: "bottoms",
    colors: [
      { name: "Indigo", hex: "#3B5998" },
      { name: "Black", hex: "#000000" },
      { name: "Grey", hex: "#6B7280" },
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    image: "/slim-fit-jeans-indigo.jpg",
    featured: true,
  },
  {
    id: "hoodie",
    name: "Essential Hoodie",
    description: "Cozy fleece hoodie with kangaroo pocket and adjustable drawstring hood.",
    price: 79,
    category: "tops",
    colors: [
      { name: "Charcoal", hex: "#374151" },
      { name: "Cream", hex: "#F5F5DC" },
      { name: "Forest", hex: "#2D5016" },
      { name: "Burgundy", hex: "#800020" },
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "/charcoal-hoodie-sweatshirt.jpg",
  },
  {
    id: "bomber-jacket",
    name: "Nylon Bomber Jacket",
    description: "Lightweight bomber jacket with ribbed cuffs and hem. Water-resistant nylon shell.",
    price: 149,
    category: "outerwear",
    colors: [
      { name: "Olive", hex: "#556B2F" },
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#000080" },
    ],
    sizes: ["S", "M", "L", "XL"],
    image: "/olive-bomber-jacket-nylon.jpg",
  },
  {
    id: "chinos",
    name: "Tailored Chinos",
    description: "Versatile chino pants with a tailored fit. Perfect for casual or smart-casual occasions.",
    price: 69,
    category: "bottoms",
    colors: [
      { name: "Khaki", hex: "#C3B091" },
      { name: "Navy", hex: "#1E3A8A" },
      { name: "Olive", hex: "#556B2F" },
      { name: "Stone", hex: "#D2B48C" },
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    image: "/khaki-chino-pants-tailored.jpg",
  },
  {
    id: "crew-sweater",
    name: "Merino Crew Sweater",
    description: "Luxurious merino wool sweater with ribbed trim. Soft and breathable.",
    price: 99,
    category: "tops",
    colors: [
      { name: "Oatmeal", hex: "#E8DCC4" },
      { name: "Charcoal", hex: "#36454F" },
      { name: "Navy", hex: "#000080" },
      { name: "Burgundy", hex: "#800020" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "/oatmeal-merino-wool-sweater.jpg",
  },
  {
    id: "trench-coat",
    name: "Classic Trench Coat",
    description: "Timeless trench coat with double-breasted closure and belt. Water-resistant fabric.",
    price: 199,
    category: "outerwear",
    colors: [
      { name: "Beige", hex: "#D4C5B9" },
      { name: "Black", hex: "#000000" },
      { name: "Navy", hex: "#1E3A8A" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "/beige-trench-coat-classic.jpg",
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (!category) return products
  return products.filter((product) => product.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured)
}
