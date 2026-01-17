"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"
import type { CarFilters } from "@/lib/types"

const brands = ["All", "Toyota", "Honda", "Lexus", "Mercedes-Benz", "BMW"]
const locations = ["All", "Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"]
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "year-new", label: "Year: Newest" },
  { value: "year-old", label: "Year: Oldest" },
]

interface CarFiltersProps {
  filters: CarFilters
  onFilterChange: (filters: CarFilters) => void
  onReset: () => void
}

export function CarFiltersComponent({ filters, onFilterChange, onReset }: CarFiltersProps) {
  const updateFilter = (key: keyof CarFilters, value: string) => {
    onFilterChange({ ...filters, [key]: value })
  }

  return (
    <div className="bg-card rounded-xl p-6 border shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-semibold text-lg">Filters</h2>
        <Button variant="ghost" size="sm" onClick={onReset}>
          <X className="h-4 w-4 mr-1" />
          Reset
        </Button>
      </div>

      <div className="space-y-5">
        <div>
          <Label htmlFor="search" className="text-sm font-medium">
            Search
          </Label>
          <div className="relative mt-1.5">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="search"
              placeholder="Search cars..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="brand" className="text-sm font-medium">
            Brand
          </Label>
          <Select value={filters.brand} onValueChange={(v) => updateFilter("brand", v)}>
            <SelectTrigger id="brand" className="mt-1.5">
              <SelectValue placeholder="Select brand" />
            </SelectTrigger>
            <SelectContent>
              {brands.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="location" className="text-sm font-medium">
            Location
          </Label>
          <Select value={filters.location} onValueChange={(v) => updateFilter("location", v)}>
            <SelectTrigger id="location" className="mt-1.5">
              <SelectValue placeholder="Select location" />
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

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label htmlFor="minPrice" className="text-sm font-medium">
              Min Price
            </Label>
            <Input
              id="minPrice"
              type="number"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => updateFilter("minPrice", e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="maxPrice" className="text-sm font-medium">
              Max Price
            </Label>
            <Input
              id="maxPrice"
              type="number"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => updateFilter("maxPrice", e.target.value)}
              className="mt-1.5"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="sortBy" className="text-sm font-medium">
            Sort By
          </Label>
          <Select value={filters.sortBy} onValueChange={(v) => updateFilter("sortBy", v)}>
            <SelectTrigger id="sortBy" className="mt-1.5">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
