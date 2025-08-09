import type React from "react"
import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" })

export const metadata: Metadata = {
  title: "Baraka Mining & Minerals LTD - Premium Tsavorite Gemstones from Kenya",
  description:
    'Discover premium Tsavorite gemstones from Kenya\'s Taita Hills. Sustainable mining practices, ethical sourcing, and exceptional quality. Founded by Elizabeth Wanjiru, "The Queen of Green."',
  keywords: "Tsavorite, gemstones, Kenya, mining, sustainable, ethical, Taita Hills, green garnets, precious stones",
  authors: [{ name: "Baraka Mining & Minerals LTD" }],
  creator: "Baraka Mining & Minerals LTD",
  publisher: "Baraka Mining & Minerals LTD",
  openGraph: {
    title: "Baraka Mining & Minerals LTD - Premium Tsavorite Gemstones",
    description: "Premium Tsavorite gemstones from Kenya's heart. Sustainable mining and ethical trade.",
    url: "https://barakamining.com",
    siteName: "Baraka Mining & Minerals LTD",
    images: [
      {
        url: "/hero-slider-1.jpg",
        width: 1200,
        height: 630,
        alt: "Baraka Mining Premium Tsavorite Gemstones",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baraka Mining & Minerals LTD - Premium Tsavorite Gemstones",
    description: "Premium Tsavorite gemstones from Kenya's heart. Sustainable mining and ethical trade.",
    images: ["/hero-slider-1.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}
