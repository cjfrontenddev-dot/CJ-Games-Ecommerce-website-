import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function DealsBanner() {
  return (
    <section className="py-20 bg-gradient-to-b from-black via-cj-dark-red/5 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-cj-dark-red/10 via-transparent to-cj-blood-red/10" />
      
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Deal 1 */}
          <Link
            href="/games?sale=true"
            className="group relative overflow-hidden glass-card bg-cj-dark-red/30 hover:bg-cj-dark-red/50 transition-all duration-500 hover:scale-105 hover:-rotate-1 depth-shadow red-flare"
          >
            <div className="absolute inset-0">
              <Image
                src="/mega.jpg"
                alt="Game Sale"
                fill
                className="object-cover opacity-30 group-hover:opacity-40 transition-opacity"
              />
            </div>
            <div className="relative h-full flex flex-col justify-center p-8">
              <span className="inline-block px-6 py-3 bg-cj-bright-red text-white text-sm font-black rounded uppercase tracking-wide mb-6 glow-red">
                Limited Time
              </span>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                Mega Sale
              </h3>
              <p className="text-white/80 text-xl mb-8 leading-relaxed">
                Up to 50% off on selected games
              </p>
              <Button className="w-fit bg-cj-bright-red hover:bg-cj-bright-red/90 text-white uppercase font-black tracking-wider text-lg px-8 py-4 glow-red-hover transition-all duration-300 hover:scale-105 depth-shadow">
                Shop Now
              </Button>
            </div>
            {/* Decorative Element */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-cj-blood-red/20 blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </Link>

          {/* Deal 2 */}
          <Link
            href="/consoles"
            className="group relative overflow-hidden glass-card bg-black/50 hover:bg-cj-blood-red/30 transition-all duration-500 hover:scale-105 hover:rotate-1 depth-shadow red-flare"
          >
            <div className="absolute inset-0">
              <Image
                src="deal2.jpg"
                alt="Console Bundle"
                fill
                className="object-cover opacity-40 group-hover:opacity-50 transition-opacity"
              />
            </div>
            <div className="relative h-full flex flex-col justify-center p-8">
              <span className="inline-block px-6 py-3 bg-cj-bright-red text-white text-sm font-black rounded uppercase tracking-wide mb-6 glow-red">
                Bundle Deal
              </span>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 uppercase tracking-tight">
                PS5 + Controller
              </h3>
              <p className="text-white/80 text-xl mb-8 leading-relaxed">
                Save ₹2,000 on the ultimate combo
              </p>
              <Button className="w-fit bg-cj-bright-red hover:bg-cj-bright-red/90 text-white uppercase font-black tracking-wider text-lg px-8 py-4 glow-red-hover transition-all duration-300 hover:scale-105 depth-shadow">
                View Bundle
              </Button>
            </div>
            {/* Decorative Element */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-cj-blood-red/20 blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </Link>
        </div>
      </div>
    </section>
  )
}
