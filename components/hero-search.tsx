"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const brands = ["Toyota", "Honda", "Lexus", "Mercedes-Benz", "BMW"]
const locations = ["Lagos", "Abuja", "Port Harcourt", "Kano", "Ibadan", "Enugu"]

export function HeroSearch() {
  const router = useRouter()
  const [search, setSearch] = useState("")
  const [brand, setBrand] = useState("")
  const [location, setLocation] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (search) params.set("search", search)
    if (brand) params.set("brand", brand)
    if (location) params.set("location", location)
    router.push(`/browse?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto">
      <div className="bg-card rounded-xl p-4 shadow-xl border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by car name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12"
            />
          </div>
          <Select value={brand} onValueChange={setBrand}>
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
          <Select value={location} onValueChange={setLocation}>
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
  )
}
