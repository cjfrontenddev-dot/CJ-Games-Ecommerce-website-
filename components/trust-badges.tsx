"use client"

import { Shield, Truck, RefreshCw, Headphones, CreditCard, Award } from "lucide-react"

const badges = [
  { icon: Shield, title: "Secure Payments", description: "256-bit SSL encryption" },
  { icon: Truck, title: "Fast Delivery", description: "Free shipping over ₹2,000" },
  { icon: RefreshCw, title: "Easy Returns", description: "30-day return policy" },
  { icon: Headphones, title: "24/7 Support", description: "Always here to help" },
  { icon: CreditCard, title: "Multiple Payments", description: "Cards, UPI, Wallets" },
  { icon: Award, title: "Genuine Products", description: "100% authentic items" },
  { icon: Shield, title: "Warranty", description: "Manufacturer warranty included" },
  { icon: Truck, title: "Next-Day Delivery", description: "Get it tomorrow" },
  { icon: RefreshCw, title: "Hassle-Free Returns", description: "No questions asked" },
  { icon: Headphones, title: "Expert Support", description: "Gaming specialists available" },
]

export function TrustBadges() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Heading and paragraph */}
      <div className="container mx-auto px-4 text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">
          Why Gamers Trust Us
        </h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          We ensure every purchase is safe, fast, and hassle-free. From secure payments to 24/7 support, we partner with top brands to give you the ultimate gaming experience.
        </p>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden">
        <style>{`
          @keyframes trustMarquee {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }

          .trust-marquee {
            display: flex;
            gap: 2.5rem;
            animation: trustMarquee 35s linear infinite;
          }

          .trust-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="trust-marquee">
          {[...badges, ...badges].map((badge, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-lg bg-black/20 flex-shrink-0 min-w-[180px] transition-transform duration-300 hover:scale-105"
            >
              <div className="w-16 h-16 rounded-lg bg-cj-blood-red/20 flex items-center justify-center mb-4">
                <badge.icon className="h-10 w-10 text-cj-blood-red" />
              </div>
              <h3 className="font-black text-lg uppercase tracking-tight mb-1 text-white">{badge.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
