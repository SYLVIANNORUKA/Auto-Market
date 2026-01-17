import { notFound } from "next/navigation"
import Link from "next/link"
import cars from "@/lib/cars.json"
import { ImageGallery } from "@/components/image-gallery"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, MessageCircle, MapPin, Calendar, Gauge, ArrowLeft, User } from "lucide-react"
import type { Car } from "@/lib/types"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function CarDetailsPage({ params }: PageProps) {
  const { id } = await params
  const car = (cars as Car[]).find((c) => c.id === Number.parseInt(id))

  if (!car) {
    notFound()
  }

  const whatsappLink = `https://wa.me/${car.seller.phone.replace(/\+/g, "")}?text=Hi, I'm interested in your ${car.year} ${car.brand} ${car.model} listed on AutoMarket.`

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/browse"
        className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <ImageGallery images={car.images} alt={`${car.brand} ${car.model}`} />

          <div className="mt-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  {car.year} {car.brand} {car.model}
                </h1>
                {car.featured && <Badge className="mt-2 bg-primary text-primary-foreground">Featured</Badge>}
              </div>
              <p className="text-3xl font-bold text-primary">${car.price.toLocaleString()}</p>
            </div>

            <div className="flex flex-wrap gap-4 text-muted-foreground mb-8">
              <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-sm">
                <Calendar className="h-4 w-4" />
                {car.year}
              </span>
              <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-sm">
                <Gauge className="h-4 w-4" />
                {car.mileage.toLocaleString()} km
              </span>
              <span className="flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-sm">
                <MapPin className="h-4 w-4" />
                {car.location}
              </span>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3 text-foreground">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{car.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold mb-4 text-foreground">Car Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Brand</p>
                  <p className="font-semibold">{car.brand}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Model</p>
                  <p className="font-semibold">{car.model}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Year</p>
                  <p className="font-semibold">{car.year}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Price</p>
                  <p className="font-semibold">${car.price.toLocaleString()}</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Mileage</p>
                  <p className="font-semibold">{car.mileage.toLocaleString()} km</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">{car.location}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="text-xl font-semibold mb-4">Contact Seller</h2>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{car.seller.name}</p>
                  <p className="text-sm text-muted-foreground">Seller</p>
                </div>
              </div>

              <div className="space-y-3">
                <Button asChild className="w-full" size="lg">
                  <a href={`tel:${car.seller.phone}`}>
                    <Phone className="h-5 w-5 mr-2" />
                    {car.seller.phone}
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent" size="lg">
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mt-4 text-center">
                Tip: Always meet in a public place and inspect the vehicle before making any payment.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
