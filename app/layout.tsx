import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FavoritesProvider } from "@/lib/favorites-context"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AutoMarket - Find Your Perfect Car",
  description: "Browse thousands of quality used cars. Buy and sell vehicles with ease on AutoMarket.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <FavoritesProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </FavoritesProvider>
        <Analytics />
      </body>
    </html>
  )
}
