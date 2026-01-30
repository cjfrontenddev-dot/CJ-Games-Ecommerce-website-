"use client"

import React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Gamepad2, Check } from "lucide-react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20 bg-gradient-to-br from-black via-cj-dark-red to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cj-bright-red/5 via-transparent to-cj-blood-red/5" />
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-cj-blood-red/20 rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-32 h-32 border border-cj-bright-red/15 rotate-45 animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 rounded-full bg-cj-blood-red/20 border border-cj-blood-red/40 flex items-center justify-center mx-auto mb-8 glow-blood-red">
            <Gamepad2 className="h-10 w-10 text-cj-blood-red" />
          </div>

          {/* Title */}
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 uppercase tracking-tight">
            Stay in the <span className="text-cj-bright-red">Game</span>
          </h2>
          
          {/* Description */}
          <p className="text-white/70 text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Subscribe to get exclusive deals, early access to new releases, and gaming news delivered to your inbox.
          </p>

          {/* Form */}
          {isSubscribed ? (
            <div className="flex items-center justify-center gap-3 text-white bg-cj-blood-red/20 border border-cj-blood-red/40 rounded-lg p-6 glass-card">
              <Check className="h-6 w-6 text-cj-bright-red flex-shrink-0" />
              <span className="text-lg font-bold">Thanks for subscribing! Check your email for confirmation.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto rounded-lg overflow-hidden border border-cj-blood-red/40">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-black/50 border-none text-white placeholder:text-white/50 focus:border-none focus:ring-0 focus:ring-cj-bright-red/50 h-14 text-lg rounded-none"
                required
              />
              <Button
                type="submit"
                className="bg-cj-bright-red hover:bg-cj-bright-red/90 text-white uppercase font-black tracking-wider text-lg px-8 py-0 glow-red-hover transition-all duration-300 hover:scale-100 depth-shadow rounded-none h-14"
              >
                Subscribe
              </Button>
            </form>
          )}

          {/* Privacy Note */}
          <p className="text-white/50 text-sm mt-6 uppercase tracking-widest font-bold">
            No spam, unsubscribe at any time. By subscribing, you agree to our Privacy Policy.
          </p>
        </div>
      </div>
    </section>
  )
}
