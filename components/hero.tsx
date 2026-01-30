"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  
  {
    id: 1,
    title: "Next-Gen Gaming Starts Here",
    subtitle: "PlayStation 5 Pro",
    description: "Experience the most powerful PlayStation ever with enhanced graphics and lightning-fast performance.",
    image: "/Hero4.png",
    cta: "Shop Now",
    href: "/consoles",
    badge: "New Arrival",
  },
  {
    id: 2,
    title: "Explore New Worlds",
    subtitle: "Latest Game Releases",
    description: "Discover epic adventures, intense action, and immersive storytelling in our newest titles.",
    image: "/Hero1.png",
    cta: "View Collection",
    href: "/games",
    badge: "Best Sellers",
  },
  {
    id: 3,
    title: "Feel Every Moment",
    subtitle: "PlayStation VR2",
    description: "Step into breathtaking virtual worlds with stunning 4K HDR visuals and immersive controls.",
    image: "/Hero3.png",
    cta: "Discover VR",
    href: "/psvr2",
    badge: "Featured",
  },
  {
  id: 4,
  title: "Precision Meets Power",
  subtitle: "DualSense Wireless Controller",
  description: "Feel every trigger pull and movement with haptic feedback and adaptive triggers built for next-gen play.",
  image: "/Hero2.png",
  cta: "Shop Controllers",
  href: "/controllers",
  badge: "Top Rated",
},
]

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative min-h-[98vh] max-h-screen overflow-hidden particle-bg">
      {/* Dramatic Background Layers */}
      <div className="absolute inset-0">
        {/* Primary Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-cj-dark-red to-black" />
        
        {/* Cinematic Light Rays */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cj-bright-red/20 to-transparent animate-pulse" />
          <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-cj-blood-red/15 to-transparent animate-pulse delay-1000" />
          <div className="absolute bottom-0 left-1/2 w-px h-1/2 bg-gradient-to-t from-transparent via-cj-bright-red/10 to-transparent animate-pulse delay-500" />
        </div>

        {/* Floating Geometric Shapes */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-cj-blood-red/30 rotate-45 animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-24 h-24 border border-cj-bright-red/20 rounded-full animate-pulse delay-700" />
        <div className="absolute top-1/2 right-1/6 w-16 h-16 bg-cj-blood-red/10 rotate-12 animate-pulse delay-300" />

        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentSlide ? "opacity-100 scale-100" : "opacity-0 scale-100"
            }`}
          >
            {/* Enhanced Background Image */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
              src={slide.image || "/placeholder.svg"}
              alt=""
              fill
              className="object-cover object-right scale-100 opacity-60"

              priority={index === 0}
            /> 
              {/* Dramatic Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
              
              {/* Red Light Flares */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cj-bright-red/5 via-transparent to-cj-blood-red/5" />
            </div>

            {/* Content */}
            <div className="relative h-full container mx-auto px-4 flex items-center justify-center min-h-[80vh]">
              <div className="max-w-4xl w-full text-center">
                {/* Massive Cinematic Headline */}
                <div className="mb-6">
                  <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none tracking-tighter cinematic-text mb-2">
                    {slide.title.split(' ').slice(0, 2).join(' ')}
                  </h1>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase tracking-tight text-cj-bright-red">
                    {slide.title.split(' ').slice(2).join(' ')}
                  </h2>
                </div>
                
                {/* Subtitle with Dramatic Effect */}
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-white/90 mb-4 uppercase tracking-wide">
                  {slide.subtitle}
                </p>
                
                {/* Description */}
                <p className="text-base sm:text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                  {slide.description}
                </p>
                
                {/* Cinematic CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    asChild 
                    size="lg" 
                    className="bg-cj-bright-red hover:bg-cj-bright-red/90 text-white uppercase font-black tracking-wider text-lg px-8 py-4 glow-red-hover transition-all duration-300 hover:scale-105 depth-shadow"
                  >
                    <Link href={slide.href} className="flex items-center gap-3">
                      {slide.cta}
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="lg" 
                    className="border-2 border-cj-blood-red bg-transparent hover:bg-cj-blood-red/10 text-cj-blood-red hover:text-white uppercase font-bold tracking-wide text-lg px-8 py-4 glow-blood-red-hover transition-all duration-300 hover:scale-105"
                  >
                    <Link href="/games" className="flex items-center gap-3">
                      Explore Collection
                      <div className="w-2 h-2 bg-cj-blood-red rounded-full animate-pulse" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Enhanced Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/50 hover:bg-cj-blood-red/20 border border-cj-blood-red/30 transition-all duration-300 hover:scale-110 glow-blood-red-hover z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-8 w-8 text-cj-bright-red" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/50 hover:bg-cj-blood-red/20 border border-cj-blood-red/30 transition-all duration-300 hover:scale-110 glow-blood-red-hover z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="h-8 w-8 text-cj-bright-red" />
      </button>

      {/* Cinematic Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-500 ${
              index === currentSlide
                ? "w-12 bg-cj-bright-red glow-red"
                : "w-3 bg-cj-blood-red/50 hover:bg-cj-blood-red hover:scale-125"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="text-center mt-2">
          <span className="text-cj-blood-red text-sm uppercase tracking-widest font-bold"></span>
        </div>
      </div>
    </section>
  )
}
