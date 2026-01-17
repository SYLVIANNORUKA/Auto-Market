"use client"

import type React from "react"

import { useState, useMemo, useEffect, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import cars from "@/lib/cars.json"
import { CarCard } from "@/components/car-card"
import { CarFiltersComponent } from "@/components/car-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SlidersHorizontal, X, Search } from "lucide-react"
import type { Car, CarFilters } from "@/lib/types"

const ITEMS_PER_PAGE = 8

const defaultFilters: CarFilters = {
  brand: "All",
  minPrice: "",
  maxPrice: "",
  location: "All",
  sortBy: "newest",
  search: "",
}

const brands = ["Toyota", "Honda", "Lexus", "Mercedes-Benz", "BMW"]
const locations = ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"]

function BrowseCarsContent() {
  const searchParams = useSearchParams()
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)

  const brandParam = searchParams.get("brand") || "All"
  const locationParam = searchParams.get("location") || "All"
  const searchParam = searchParams.get("search") || ""

  const [filters, setFilters] = useState<CarFilters>(() => {
    return {
      ...defaultFilters,
      brand: brandParam,
      location: locationParam,
      search: searchParam,
    }
  })

  const [heroSearch, setHeroSearch] = useState("")
  const [heroBrand, setHeroBrand] = useState("")
  const [heroLocation, setHeroLocation] = useState("")

  useEffect(() => {
    setFilters((prev) => {
      if (prev.brand === brandParam && prev.location === locationParam && prev.search === searchParam) {
        return prev
      }
      return {
        ...defaultFilters,
        brand: brandParam,
        location: locationParam,
        search: searchParam,
      }
    })
    setCurrentPage(1)
  }, [brandParam, locationParam, searchParam])

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setFilters({
      ...defaultFilters,
      search: heroSearch,
      brand: heroBrand || "All",
      location: heroLocation || "All",
    })
    setCurrentPage(1)
  }

  const filteredCars = useMemo(() => {
    let result = [...(cars as Car[])]

    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(
        (car) => car.brand.toLowerCase().includes(searchLower) || car.model.toLowerCase().includes(searchLower),
      )
    }

    if (filters.brand && filters.brand !== "All") {
      result = result.filter((car) => car.brand === filters.brand)
    }

    if (filters.location && filters.location !== "All") {
      result = result.filter((car) => car.location === filters.location)
    }

    if (filters.minPrice) {
      result = result.filter((car) => car.price >= Number.parseInt(filters.minPrice))
    }

    if (filters.maxPrice) {
      result = result.filter((car) => car.price <= Number.parseInt(filters.maxPrice))
    }

    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "year-new":
        result.sort((a, b) => b.year - a.year)
        break
      case "year-old":
        result.sort((a, b) => a.year - b.year)
        break
      default:
        result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [filters])

  const totalPages = Math.ceil(filteredCars.length / ITEMS_PER_PAGE)
  const paginatedCars = filteredCars.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const resetFilters = () => {
    setFilters(defaultFilters)
    setHeroSearch("")
    setHeroBrand("")
    setHeroLocation("")
    setCurrentPage(1)
  }

  return (
    <div>
      <section className="bg-primary/10 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Find Your Perfect Car</h1>
            <p className="text-muted-foreground">
              Browse thousands of quality vehicles from trusted sellers across Nigeria
            </p>
          </div>

          <form onSubmit={handleHeroSearch} className="max-w-4xl mx-auto">
            <div className="bg-card rounded-xl p-4 shadow-lg border">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <Input
                    placeholder="Search by car name..."
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    className="h-12"
                  />
                </div>
                <Select value={heroBrand} onValueChange={setHeroBrand}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    {brands.map((b) => (
                      <SelectItem key={b} value={b}>
                        {b}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={heroLocation} onValueChange={setHeroLocation}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Location" />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" size="lg" className="w-full mt-4 h-12">
                <Search className="mr-2 h-5 w-5" />
                Search Cars
              </Button>
            </div>
          </form>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Browse Cars</h2>
            <p className="text-muted-foreground mt-1">
              {filteredCars.length} {filteredCars.length === 1 ? "car" : "cars"} found
            </p>
          </div>
          <Button
            variant="outline"
            className="lg:hidden bg-transparent"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            {showMobileFilters ? <X className="h-4 w-4 mr-2" /> : <SlidersHorizontal className="h-4 w-4 mr-2" />}
            Filters
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-72 flex-shrink-0 ${showMobileFilters ? "block" : "hidden lg:block"}`}>
            <CarFiltersComponent
              filters={filters}
              onFilterChange={(newFilters) => {
                setFilters(newFilters)
                setCurrentPage(1)
              }}
              onReset={resetFilters}
            />
          </aside>

          <div className="flex-1">
            {paginatedCars.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedCars.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="flex justify-center gap-2 mt-10">
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => handlePageChange(page)}
                        className="w-10"
                      >
                        {page}
                      </Button>
                    ))}
                    <Button
                      variant="outline"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No cars found matching your criteria</p>
                <Button onClick={resetFilters}>Reset Filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BrowseCarsPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading...</div>}>
      <BrowseCarsContent />
    </Suspense>
  )
}
