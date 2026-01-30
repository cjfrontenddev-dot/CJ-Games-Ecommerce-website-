"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { useCart } from "@/context/cart-context"
import { useWishlist } from "@/context/wishlist-context"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Eye, Star } from "lucide-react"
import type { Product } from "@/data/products"
import styles from "./product-card.module.css"

interface ProductCardProps {
  product: Product
  index?: number
}

const badgeColors = {
  "Best Seller": "bg-primary text-primary-foreground",
  "New": "bg-green-600 text-white",
  "Limited Stock": "bg-orange-600 text-white",
  "Sale": "bg-accent text-accent-foreground",
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, isInCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()

  const inWishlist = isInWishlist(product.id)
  const inCart = isInCart(product.id)

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Link href={`/product/${product.id}`}>
      <div className={styles.card}>
        {/* Image Container */}
        <div className={styles.imageContainer}>
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className={styles.image}
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={`${styles.badge} ${badgeColors[product.badge]}`}
            >
              {product.badge}
            </span>
          )}

          {/* Discount Badge */}
          {discount > 0 && (
            <span className={styles.discountBadge}>
              -{discount}%
            </span>
          )}

          {/* Quick Actions Overlay */}
          <div className={styles.overlay}>
            <button
              className={styles.button}
              onClick={handleWishlistToggle}
              aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            >
              <Heart
                className={inWishlist ? "fill-red-500 text-red-500" : ""}
              />
            </button>
            <button
              className={styles.button}
              onClick={handleAddToCart}
              aria-label="Add to cart"
            >
              <ShoppingCart
                className={inCart ? "fill-red-500 text-red-500" : ""}
              />
            </button>
            <button
              className={styles.button}
              aria-label="Quick view"
            >
              <Eye />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {/* Rating */}
          <div className={styles.rating}>
            <Star />
            <span>{product.rating}</span>
            <span className={styles.reviews}>
              ({product.reviews.toLocaleString()})
            </span>
          </div>

          {/* Name */}
          <h3 className={styles.name}>
            {product.name}
          </h3>

          {/* Price */}
          <div className={styles.price}>
            <span className={styles.current}>
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className={styles.original}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Stock Status */}
          {!product.inStock && (
            <p className={styles.outOfStock}>Out of Stock</p>
          )}
        </div>
      </div>
    </Link>
  )
}
