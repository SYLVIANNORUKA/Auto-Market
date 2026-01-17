import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FeaturedCars } from "@/components/featured-cars"
import { BrandCategories } from "@/components/brand-categories"
import { CTASection } from "@/components/cta-section"
import { ArrowRight, Search } from "lucide-react"

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80"
            alt="Luxury sports car"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
              Find Your Perfect Car
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8">
              Browse thousands of quality vehicles from trusted sellers across Nigeria. Your dream car is just a click
              away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-lg px-8">
                <Link href="/browse">
                  <Search className="mr-2 h-5 w-5" />
                  Browse Cars
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/sell">
                  Sell Your Car
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <FeaturedCars />
      <BrandCategories />
      <CTASection />
    </>
  )
}
