"use client"

import Image from "next/image"

const badges = [
  { name: "PlayStation", logo: "/logo1.png" },
  { name: "Sony", logo: "/logo2.png" },
  { name: "Razer", logo: "/logo3.png" },
  { name: "SteelSeries", logo: "/logo4.png" },
  { name: "Corsair", logo: "/logo5.png" },
  { name: "HyperX", logo: "/logo6.png" },
  { name: "Logitech", logo: "/logo7.png" },
  { name: "Astro", logo: "/logo8.png" },
  { name: "Turtle Beach", logo: "/logo9.png" },
  { name: "Alienware", logo: "/logo10.png" },
]

export function BrandLogos() {
  return (
    <section className="py-16 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 relative text-center mb-12">
        {/* Heading and paragraph */}
        <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">
          Featured Gaming Brands
        </h2>
        <p className="text-white/60 max-w-xl mx-auto">
          We collaborate with the world's top gaming brands to bring you the best gaming gear and experiences. From consoles to accessories, every brand you trust is here.
        </p>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }

          .marquee {
            display: flex;
            gap: 4rem;
            animation: marquee 25s linear infinite;
          }

          .marquee:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="marquee">
          {[...badges, ...badges].map((badge, index) => (
            <div key={index} className="flex-shrink-0">
              <Image
                src={badge.logo}
                alt={badge.name}
                width={120}
                height={120}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
