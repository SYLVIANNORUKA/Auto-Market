"use client"

import Link from "next/link"
import cars from "@/lib/cars.json"
import { CarCard } from "@/components/car-card"
import { useFavorites } from "@/lib/favorites-context"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import type { Car } from "@/lib/types"

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const favoriteCars = (cars as Car[]).filter((car) => favorites.includes(car.id))

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Saved Cars</h1>
        <p className="text-muted-foreground mt-1">
          {favorites.length} {favorites.length === 1 ? "car" : "cars"} saved
        </p>
      </div>

      {favoriteCars.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-xl font-semibold mb-2">No saved cars yet</h2>
          <p className="text-muted-foreground mb-6">Browse our listings and save cars you're interested in</p>
          <Button asChild>
            <Link href="/browse">Browse Cars</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
