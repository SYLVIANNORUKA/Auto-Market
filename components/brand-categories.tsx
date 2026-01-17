import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const brands = [
  { name: "Toyota", image: "/toyota-logo.png" },
  { name: "Honda", image: "/honda-logo.png" },
  { name: "Lexus", image: "/lexus-logo.jpg" },
  { name: "Mercedes-Benz", image: "/mercedes-benz-logo.png" },
  { name: "BMW", image: "/bmw-logo.png" },
]

export function BrandCategories() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-foreground">Browse by Brand</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {brands.map((brand) => (
            <Link key={brand.name} href={`/browse?brand=${brand.name}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-6 flex flex-col items-center justify-center">
                  <div className="w-20 h-16 relative mb-3 opacity-70 group-hover:opacity-100 transition-opacity">
                    <img
                      src={brand.image || "/placeholder.svg"}
                      alt={brand.name}
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <span className="font-medium text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {brand.name}
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
