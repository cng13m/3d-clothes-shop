"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { CheckCircle2, Package, Mail } from "lucide-react"
import { motion } from "framer-motion"

export default function CheckoutSuccessPage() {
  const orderNumber = `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10"
              >
                <CheckCircle2 className="h-12 w-12 text-primary" />
              </motion.div>

              <h1 className="text-balance text-4xl font-bold text-foreground">Order Confirmed!</h1>
              <p className="mt-4 text-pretty text-lg text-muted-foreground leading-relaxed">
                Thank you for your purchase. Your order has been successfully placed.
              </p>

              <Card className="mt-8 p-6 text-left">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-sm font-medium text-muted-foreground">Order Number</h2>
                    <p className="mt-1 text-2xl font-bold text-foreground">{orderNumber}</p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                      <Mail className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">Confirmation Email</h3>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                          Check your inbox for order details
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                      <Package className="mt-0.5 h-5 w-5 text-primary" />
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">Estimated Delivery</h3>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">5-7 business days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button asChild size="lg">
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
