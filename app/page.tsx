import { Hero } from "@/components/hero"
import { Categories } from "@/components/categories"
import { FeaturedProducts } from "@/components/featured-products"
import { DealsBanner } from "@/components/deals-banner"
import { TrustBadges } from "@/components/trust-badges"
import { BrandLogos } from "@/components/brand-logos"
import { Newsletter } from "@/components/newsletter"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <DealsBanner />
      <TrustBadges />
      <BrandLogos />
      <Newsletter />
    </>
  )
}
