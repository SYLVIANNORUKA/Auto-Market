"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin, Calendar, Gauge } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/lib/favorites-context"
import type { Car } from "@/lib/types"

interface CarCardProps {
  car: Car
}

export function CarCard({ car }: CarCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites()
  const favorite = isFavorite(car.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (favorite) {
      removeFavorite(car.id)
    } else {
      addFavorite(car.id)
    }
  }

  return (
    <Link href={`/car/${car.id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 h-full">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={car.images[0] || "/placeholder.svg"}
            alt={`${car.brand} ${car.model}`}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-background/80 hover:bg-background"
            onClick={handleFavoriteClick}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={`h-5 w-5 ${favorite ? "fill-primary text-primary" : "text-muted-foreground"}`} />
          </Button>
          {car.featured && <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">Featured</Badge>}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                {car.brand} {car.model}
              </h3>
              <p className="text-2xl font-bold text-primary">${car.price.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-3">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {car.year}
            </span>
            <span className="flex items-center gap-1">
              <Gauge className="h-4 w-4" />
              {car.mileage.toLocaleString()} km
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {car.location}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
