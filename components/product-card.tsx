"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"
import { motion } from "framer-motion"
import { useState } from "react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link href={`/shop/${product.id}`} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="group h-full">
        <Card className="h-full overflow-hidden border-border transition-shadow hover:shadow-lg">
          <CardContent className="p-0">
            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden bg-muted">
              <motion.div
                animate={{ scale: isHovered ? 1.05 : 1 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </motion.div>
              {product.featured && (
                <Badge className="absolute left-3 top-3 bg-primary text-primary-foreground">Featured</Badge>
              )}
            </div>

            {/* Product Info */}
            <div className="p-4">
              <h3 className="text-balance text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{product.description}</p>

              {/* Color Options */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Colors:</span>
                <div className="flex gap-1">
                  {product.colors.slice(0, 4).map((color) => (
                    <motion.div
                      key={color.name}
                      whileHover={{ scale: 1.2 }}
                      className="h-5 w-5 rounded-full border-2 border-border"
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    />
                  ))}
                  {product.colors.length > 4 && (
                    <div className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-border bg-muted text-xs text-muted-foreground">
                      +{product.colors.length - 4}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>

          <CardFooter className="border-t border-border bg-muted/30 p-4">
            <div className="flex w-full items-center justify-between">
              <span className="text-2xl font-bold text-foreground">${product.price}</span>
              <motion.span
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm text-muted-foreground"
              >
                View Details →
              </motion.span>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </Link>
  )
}
