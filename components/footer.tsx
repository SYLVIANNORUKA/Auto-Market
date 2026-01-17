import Link from "next/link"
import { Car, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Car className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">AutoMarket</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trusted destination for buying and selling quality vehicles. Find your perfect car today.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-background text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/browse" className="text-muted-foreground hover:text-background text-sm transition-colors">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-muted-foreground hover:text-background text-sm transition-colors">
                  Sell Your Car
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-background text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Popular Brands</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/browse?brand=Toyota"
                  className="text-muted-foreground hover:text-background text-sm transition-colors"
                >
                  Toyota
                </Link>
              </li>
              <li>
                <Link
                  href="/browse?brand=Honda"
                  className="text-muted-foreground hover:text-background text-sm transition-colors"
                >
                  Honda
                </Link>
              </li>
              <li>
                <Link
                  href="/browse?brand=Lexus"
                  className="text-muted-foreground hover:text-background text-sm transition-colors"
                >
                  Lexus
                </Link>
              </li>
              <li>
                <Link
                  href="/browse?brand=Mercedes-Benz"
                  className="text-muted-foreground hover:text-background text-sm transition-colors"
                >
                  Mercedes-Benz
                </Link>
              </li>
              <li>
                <Link
                  href="/browse?brand=BMW"
                  className="text-muted-foreground hover:text-background text-sm transition-colors"
                >
                  BMW
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="h-4 w-4" />
                <span>Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone className="h-4 w-4" />
                <span>+234 801 234 5678</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Mail className="h-4 w-4" />
                <span>info@automarket.com</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-background transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-background transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-background transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-muted-foreground/20 mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} AutoMarket. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
