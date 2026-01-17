import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Car, DollarSign, Shield } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready to Sell Your Car?</h2>
          <p className="text-lg opacity-90 mb-8">
            List your vehicle on AutoMarket and reach thousands of potential buyers. Fast, easy, and free!
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/sell">Sell Your Car Now</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
              <Car className="h-8 w-8" />
            </div>
            <h3 className="font-semibold text-xl mb-2">Wide Selection</h3>
            <p className="opacity-80">Browse thousands of quality vehicles from trusted sellers</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
              <DollarSign className="h-8 w-8" />
            </div>
            <h3 className="font-semibold text-xl mb-2">Best Prices</h3>
            <p className="opacity-80">Find competitive prices and great deals on all vehicles</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8" />
            </div>
            <h3 className="font-semibold text-xl mb-2">Trusted Platform</h3>
            <p className="opacity-80">Connect directly with sellers for safe transactions</p>
          </div>
        </div>
      </div>
    </section>
  )
}
