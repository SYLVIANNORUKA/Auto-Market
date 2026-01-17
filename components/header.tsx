"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Car, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/lib/favorites-context"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { favorites } = useFavorites()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">AutoMarket</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/browse"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Browse Cars
            </Link>
            <Link
              href="/sell"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Sell Your Car
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/favorites" className="relative">
              <Heart className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-primary text-[10px] font-bold text-primary-foreground flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Button asChild>
              <Link href="/sell">Sell Your Car</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="text-sm font-medium hover:text-primary" onClick={() => setIsOpen(false)}>
                Home
              </Link>
              <Link href="/browse" className="text-sm font-medium hover:text-primary" onClick={() => setIsOpen(false)}>
                Browse Cars
              </Link>
              <Link href="/sell" className="text-sm font-medium hover:text-primary" onClick={() => setIsOpen(false)}>
                Sell Your Car
              </Link>
              <Link href="/contact" className="text-sm font-medium hover:text-primary" onClick={() => setIsOpen(false)}>
                Contact
              </Link>
              <Link
                href="/favorites"
                className="text-sm font-medium hover:text-primary flex items-center gap-2"
                onClick={() => setIsOpen(false)}
              >
                <Heart className="h-4 w-4" />
                Favorites ({favorites.length})
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
