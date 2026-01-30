"use client"

import { useState } from "react"
import Link from "next/link"
import { ProductCard } from "@/components/product-card"
import { products } from "@/data/products"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const tabs = [
  { id: "featured", label: "Featured" },
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new", label: "New Arrivals" },
  { id: "deals", label: "Deals" },
]

export function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("featured")

  // Directly compute filtered products
  let displayProducts = []
  
  if (activeTab === "bestsellers") {
    displayProducts = products.filter((p) => p.badge === "Best Seller").slice(0, 8)
  } else if (activeTab === "new") {
    displayProducts = products.filter((p) => p.badge === "New").slice(0, 8)
  } else if (activeTab === "deals") {
    displayProducts = products.filter((p) => p.originalPrice && p.originalPrice > p.price).slice(0, 8)
  } else {
    // featured
    displayProducts = products.filter((p) => p.badge === "Best Seller" || p.badge === "New").slice(0, 8)
  }

  return (
    <section className="py-20 bg-gradient-to-b from-black via-cj-dark-red/5 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cj-dark-red/5 to-transparent" />
      <div className="absolute inset-0 particle-bg opacity-20" />

      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight cinematic-text">
              Featured Products
            </h2>
            <p className="text-white/60 mt-4 text-xl leading-relaxed">
              Discover our most popular gaming gear
            </p>
          </div>
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: '900',
                  letterSpacing: '0.05em',
                  border: '2px solid',
                  cursor: 'pointer',
                  transition: 'all 300ms ease-in-out',
                  backgroundColor: activeTab === tab.id ? '#ff0000' : 'transparent',
                  color: activeTab === tab.id ? '#ffffff' : '#950101',
                  borderColor: activeTab === tab.id ? '#ff0000' : '#950101',
                }}
                onMouseEnter={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.borderColor = '#ff0000'
                    e.currentTarget.style.color = '#ff0000'
                    e.currentTarget.style.backgroundColor = 'rgba(149, 1, 1, 0.1)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeTab !== tab.id) {
                    e.currentTarget.style.borderColor = '#950101'
                    e.currentTarget.style.color = '#950101'
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {displayProducts.length > 0 ? (
            displayProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-white/60 text-lg">No products found</p>
            </div>
          )}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <Button asChild variant="outline" size="lg" className="border-cj-bright-red text-cj-bright-red hover:bg-cj-bright-red hover:text-white bg-transparent uppercase font-black tracking-wider text-lg px-12 py-6 glow-red-hover transition-all duration-300 hover:scale-105 depth-shadow">
            <Link href="/products" className="inline-flex items-center gap-3">
              View All Products <ArrowRight className="h-6 w-6" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
