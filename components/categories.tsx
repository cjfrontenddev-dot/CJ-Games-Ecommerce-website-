import Link from "next/link"
import Image from "next/image"
import { categories } from "@/data/products"
import { ArrowRight } from "lucide-react"

export function Categories() {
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
            Shop by Category
            </h2>
            <p className="text-white/60 mt-4 text-xl leading-relaxed">
              Find exactly what you&apos;re looking for
            </p>
          </div>
          <Link
            href="/games"
            className="hidden md:flex items-center gap-3 text-cj-blood-red hover:text-cj-bright-red uppercase font-black tracking-wider text-lg transition-all duration-300 hover:scale-105 relative group"
          >
            View All 
            <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-bright-red group-hover:w-full transition-all duration-300" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={category.href}
              className={`group relative aspect-square overflow-hidden glass-card transition-all duration-500 hover:scale-105 hover:-rotate-1 depth-shadow red-flare ${
                index % 2 === 0 ? 'bg-cj-dark-red/30' : 'bg-black/50'
              }`}
            >
              {/* Background Image */}
              <Image
                src={category.image || '/images/placeholder-category.jpg'}
                alt={category.name}
                fill
                className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
              />
              
              {/* Dramatic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-cj-bright-red/10 via-transparent to-cj-blood-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Floating Particles */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-cj-bright-red rounded-full animate-pulse opacity-60" />
              <div className="absolute bottom-6 left-6 w-1 h-1 bg-cj-blood-red rounded-full animate-pulse delay-300 opacity-40" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2 group-hover:text-cj-bright-red transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{category.description}</p>
                
                {/* Cinematic Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cj-bright-red/50 transition-all duration-500 rounded-lg" />
                <div className="absolute inset-0 bg-gradient-to-t from-cj-bright-red/0 via-transparent to-cj-bright-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-cj-bright-red/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            </Link>
          ))}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-6 text-center md:hidden">
          <Link
            href="/games"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 uppercase font-bold tracking-wide transition-colors"
          >
            View All Categories <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
