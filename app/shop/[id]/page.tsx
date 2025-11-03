import { notFound } from "next/navigation"
import { getProductById } from "@/lib/products"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductDetails } from "@/components/product-details"

interface ProductPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <ProductDetails product={product} />
      </main>
      <Footer />
    </div>
  )
}

export async function generateStaticParams() {
  // This will pre-render all product pages at build time
  const products = await import("@/lib/products").then((mod) => mod.products)
  return products.map((product) => ({
    id: product.id,
  }))
}
