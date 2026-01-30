"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCart } from "@/context/cart-context"
import { useWishlist } from "@/context/wishlist-context"
import { useAuth } from "@/context/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Wallet,
  LogOut,
  Gamepad2,
} from "lucide-react"

const navLinks = [
  { name: "Games", href: "/games" },
  { name: "Consoles", href: "/consoles" },
  { name: "Controllers", href: "/controllers" },
  { name: "PS VR2", href: "/psvr2" },
  { name: "Audio", href: "/audio" },
]

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { totalItems } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  const handleSearch = (query: string) => {
    if (query.trim()) {
      router.push(`/products?search=${encodeURIComponent(query.trim())}`)
      setSearchQuery("")
      setIsSearchOpen(false)
    }
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(searchQuery)
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(searchQuery)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-cj-blood-red/20">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
      <div className="relative flex-shrink-0">
        {/* Logo Icon */}
        <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-cj-bright-red to-cj-blood-red rounded-xl group-hover:from-cj-bright-red/90 group-hover:to-cj-blood-red/90 transition-all duration-300 glow-red-hover shadow-2xl">
          <Gamepad2 className="h-8 w-8 text-white drop-shadow-lg" />
        </div>
        {/* Premium glow ring */}
        <div className="absolute inset-0 rounded-xl bg-cj-bright-red/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Logo Text */}
      <div className="flex flex-col justify-center">
        <span className="text-2xl font-black tracking-tight hidden sm:inline-block uppercase text-cj-blood-red drop-shadow-[0_2px_6px_rgba(120,0,0,0.6)]">
          CJ
        </span>
        <span className="text-lg font-semibold tracking-wide hidden sm:inline-block uppercase text-white/70 group-hover:text-white transition-colors duration-300">
          Games
        </span>
      </div>
    </Link>


          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-white/80 hover:text-cj-bright-red uppercase tracking-wide transition-all duration-300 hover:scale-105 relative group"
              >
                {link.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cj-bright-red group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground cursor-pointer" onClick={() => handleSearch(searchQuery)} />
              <Input
                type="search"
                placeholder="Search games, consoles, accessories..."
                className="w-full pl-10 bg-secondary border-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </form>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Mobile Search Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle search</span>
            </Button>

            {/* Wishlist */}
            <Link href="/wishlist">
              <Button variant="ghost" size="icon" className="relative h-12 w-12 rounded-full bg-cj-blood-red/10 border border-cj-blood-red/30 hover:bg-cj-blood-red/20 hover:border-cj-blood-red/50 transition-all duration-300 hover:scale-110 glow-blood-red-hover">
                <Heart className="h-6 w-6 text-cj-blood-red" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-cj-bright-red text-white text-xs font-black flex items-center justify-center animate-pulse">
                    {wishlistItems.length}
                  </span>
                )}
                <span className="sr-only">Wishlist</span>
              </Button>
            </Link>

            {/* Cart */}
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative h-12 w-12 rounded-full bg-cj-bright-red/10 border border-cj-bright-red/30 hover:bg-cj-bright-red/20 hover:border-cj-bright-red/50 transition-all duration-300 hover:scale-110 glow-red-hover">
                <ShoppingCart className="h-6 w-6 text-cj-bright-red" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-cj-bright-red text-white text-xs font-black flex items-center justify-center animate-pulse">
                    {totalItems}
                  </span>
                )}
                <span className="sr-only">Cart</span>
              </Button>
            </Link>

            {/* User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-cj-blood-red/10 border border-cj-blood-red/30 hover:bg-cj-blood-red/20 hover:border-cj-blood-red/50 transition-all duration-300 hover:scale-110 glow-blood-red-hover">
                    <User className="h-6 w-6 text-cj-blood-red" />
                    <span className="sr-only">User menu</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/wallet" className="cursor-pointer">
                      <Wallet className="mr-2 h-4 w-4" />
                      Wallet: ₹{user?.walletBalance.toLocaleString()}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full bg-cj-blood-red/10 border border-cj-blood-red/30 hover:bg-cj-blood-red/20 hover:border-cj-blood-red/50 transition-all duration-300 hover:scale-110 glow-blood-red-hover">
                  <User className="h-6 w-6 text-cj-blood-red" />
                  <span className="sr-only">Login</span>
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden h-12 w-12 rounded-full bg-cj-blood-red/10 border border-cj-blood-red/30 hover:bg-cj-blood-red/20 hover:border-cj-blood-red/50 transition-all duration-300 hover:scale-110 glow-blood-red-hover">
                  <Menu className="h-6 w-6 text-cj-blood-red" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-2">
                    <Gamepad2 className="h-6 w-6 text-primary" />
                    CJ Games
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-xl font-bold py-2 border-b border-border uppercase tracking-wide hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground cursor-pointer" onClick={() => handleSearch(searchQuery)} />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full pl-10 bg-secondary border-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </form>
          </div>
        )}
      </div>
    </header>
  )
}
