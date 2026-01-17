import cars from "@/lib/cars.json"
import { CarCard } from "@/components/car-card"
import type { Car } from "@/lib/types"

export function FeaturedCars() {
  const featuredCars = (cars as Car[]).filter((car) => car.featured).slice(0, 4)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Featured Cars</h2>
          <a href="/browse" className="text-primary hover:underline font-medium">
            View All
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  )
}
