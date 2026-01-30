import Link from "next/link"
import { Gamepad2, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  shop: [
    { name: "Games", href: "/games" },
    { name: "Consoles", href: "/consoles" },
    { name: "Controllers", href: "/controllers" },
    { name: "PS VR2", href: "/psvr2" },
    { name: "Audio", href: "/audio" },
  ],
  support: [
    { name: "Contact Us", href: "#" },
    { name: "FAQs", href: "#" },
    { name: "Shipping Info", href: "#" },
    { name: "Returns", href: "#" },
    { name: "Track Order", href: "#" },
  ],
  company: [
    { name: "About Us", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Press", href: "#" },
    { name: "Blog", href: "#" },
  ],
  legal: [
    { name: "Terms of Service", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "Youtube", icon: Youtube, href: "#" },
]

const paymentMethods = ["Visa", "Mastercard", "UPI", "Paytm", "RuPay"]

export function Footer() {
  return (
    <footer className="bg-black border-t border-cj-blood-red/20 relative overflow-hidden w-full">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-cj-dark-red/20 via-transparent to-cj-blood-red/20" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ff0000' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-cj-dark-red/10 via-transparent to-transparent" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cj-blood-red/50 to-transparent" />

      {/* Main Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2 text-left">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="flex items-center justify-center w-16 h-16 bg-cj-bright-red rounded-lg group-hover:bg-cj-bright-red/80 transition-all duration-300 glow-red-hover">
                <Gamepad2 className="h-8 w-8 text-white" />
              </div>
              <span className="text-3xl font-black uppercase bg-gradient-to-r from-white to-cj-blood-red bg-clip-text text-transparent">
                CJ Games
              </span>
            </Link>
            <p className="text-white/60 mb-6 leading-relaxed">
              Your ultimate destination for premium gaming experiences. Next-gen gaming starts here.
            </p>
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 glow-blood-red-hover"
                >
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div className="text-left">
            <h3 className="font-black mb-6 uppercase tracking-tight text-white">Shop</h3>
            <ul className="space-y-4">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-cj-blood-red uppercase tracking-wide transition-all duration-300 hover:translate-x-2 relative group"
                  >
                    {link.name}
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-blood-red group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="text-left">
            <h3 className="font-black mb-6 uppercase tracking-tight text-white">Support</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-cj-blood-red uppercase tracking-wide transition-all duration-300 hover:translate-x-2 relative group"
                  >
                    {link.name}
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-blood-red group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="text-left">
            <h3 className="font-black mb-6 uppercase tracking-tight text-white">Company</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-cj-blood-red uppercase tracking-wide transition-all duration-300 hover:translate-x-2 relative group"
                  >
                    {link.name}
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-blood-red group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="text-left">
            <h3 className="font-black mb-6 uppercase tracking-tight text-white">Legal</h3>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-cj-blood-red uppercase tracking-wide transition-all duration-300 hover:translate-x-2 relative group"
                  >
                    {link.name}
                    <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-blood-red group-hover:w-full transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-4 text-center">
            <span className="text-sm text-muted-foreground">Payment Methods:</span>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 bg-secondary rounded text-xs font-medium"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-border pt-8 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
              </svg>
              <span className="text-sm">Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
              <span className="text-sm">Verified Seller</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
              </svg>
              <span className="text-sm">Easy Returns</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
              </svg>
              <span className="text-sm">Fast Delivery</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cj-blood-red/20 pt-12">
          <p className="text-white/40 text-sm uppercase tracking-widest font-bold text-center">
            © {new Date().getFullYear()} CJ Games. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
