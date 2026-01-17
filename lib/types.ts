export interface Car {
  id: number
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  location: string
  description: string
  images: string[]
  seller: {
    name: string
    phone: string
  }
  featured: boolean
}

export interface CarFilters {
  brand: string
  minPrice: string
  maxPrice: string
  location: string
  sortBy: string
  search: string
}
