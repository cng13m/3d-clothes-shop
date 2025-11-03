"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { ShoppingBag, Check, Box, ImageIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Product3DViewer } from "@/components/product-3d-viewer"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name)
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)
  const [viewMode, setViewMode] = useState<"3d" | "image">("3d")
  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(product, selectedColor, selectedSize, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  // Get the hex color for the selected color
  const selectedColorHex = product.colors.find((c) => c.name === selectedColor)?.hex || "#000000"

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {/* Product Viewer */}
          <div className="space-y-4">
            <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "3d" | "image")} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="3d" className="flex items-center gap-2">
                  <Box className="h-4 w-4" />
                  3D View
                </TabsTrigger>
                <TabsTrigger value="image" className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4" />
                  Photo
                </TabsTrigger>
              </TabsList>

              <TabsContent value="3d" className="mt-4">
                <Product3DViewer productName={product.name} color={selectedColorHex} />
              </TabsContent>

              <TabsContent value="image" className="mt-4">
                <Card className="overflow-hidden border-border">
                  <div className="relative aspect-square bg-muted">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover"
                      priority
                    />
                    {product.featured && (
                      <Badge className="absolute left-4 top-4 bg-primary text-primary-foreground">Featured</Badge>
                    )}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground">{product.name}</h1>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">{product.description}</p>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-foreground">${product.price}</span>
              <Badge variant="secondary" className="text-sm">
                {product.category}
              </Badge>
            </div>

            {/* Color Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Color: <span className="text-muted-foreground">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <motion.button
                    key={color.name}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedColor(color.name)}
                    className={`group relative h-10 w-10 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? "border-primary ring-2 ring-primary ring-offset-2"
                        : "border-border hover:border-muted-foreground"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    <AnimatePresence>
                      {selectedColor === color.name && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                          <Check className="absolute inset-0 m-auto h-5 w-5 text-white drop-shadow-md" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">
                Size: <span className="text-muted-foreground">{selectedSize}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <motion.div key={size} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      variant={selectedSize === size ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSize(size)}
                      className="min-w-[3rem]"
                    >
                      {size}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-foreground">Quantity</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <motion.span
                  key={quantity}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="w-12 text-center text-lg font-medium text-foreground"
                >
                  {quantity}
                </motion.span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  disabled={quantity >= 10}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex gap-3">
              <Button size="lg" className="flex-1 group" onClick={handleAddToCart} disabled={addedToCart}>
                <AnimatePresence mode="wait">
                  {addedToCart ? (
                    <motion.div
                      key="added"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <Check className="h-5 w-5" />
                      Added to Cart
                    </motion.div>
                  ) : (
                    <motion.div
                      key="add"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingBag className="h-5 w-5 transition-transform group-hover:scale-110" />
                      Add to Cart
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>
            </div>

            {/* Product Details */}
            <Card className="border-border bg-muted/30 p-6">
              <h3 className="mb-3 text-sm font-semibold text-foreground">Product Details</h3>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                <li>• Available in {product.colors.length} colors</li>
                <li>• {product.sizes.length} sizes available</li>
                <li>• Premium quality materials</li>
                <li>• Free shipping on orders over $100</li>
                <li>• 30-day return policy</li>
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
