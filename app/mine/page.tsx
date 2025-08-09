"use client"

import { useState } from "react"
import PageWrapper from "@/components/layout/page-wrapper"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import { Button } from "@/components/ui/button"

const initialImages = [
  "/worker (1).jpg", 
  "/worker (2).jpg", 
  "/worker (3).jpg", 
  "/worker (4).jpg",
  "/worker (5).jpg",
  "/worker (6).jpg",
  "/worker (7).jpg",
  "/worker (8).jpg",
  "/worker (9).jpg",
  "/worker (10).jpg",
  "/worker (11).jpg",
  "/worker (12).jpg",
  "/worker (13).jpg",
  "/worker (14).jpg",
  "/worker (15).jpg",
  "/worker (16).jpg",
  "/worker (17).jpg",
  "/worker (18).jpg",]

const additionalImages = [
  
  "/worker (19).jpg",
  "/worker (20).jpg",
  "/worker (21).jpg",
  "/worker (22).jpg",
  "/worker (23).jpg",
  "/worker (24).jpg",
  "/worker (25).jpg",
  "/worker (26).jpg",
  "/worker (27).jpg",
  "/worker (28).jpg",
  "/worker (29).jpg",
  "/worker (30).jpg",
  "/worker (31).jpg",
  "/worker (32).jpg",
  "/worker (33).jpg",
  "/worker (34).jpg",
  "/worker (35).jpg",
  "/worker (36).jpg",
  "/worker (37).jpg",
]

const miningSteps = [
  {
    number: "1",
    title: "Exploration",
    description: "Geological surveys and prospecting to identify potential gemstone deposits.",
    icon: "🔍",
  },
  {
    number: "2",
    title: "Extraction",
    description: "Careful extraction of Tsavorite gemstones using sustainable mining methods.",
    icon: "⛏️",
  },
  {
    number: "3",
    title: "Processing",
    description: "Sorting, grading, and initial processing of raw gemstone materials.",
    icon: "⚙️",
  },
  {
    number: "4",
    title: "Quality Control",
    description: "Rigorous quality assessment and certification of finished gemstones.",
    icon: "🔬",
  },
]

export default function MinePage() {
  const [displayedImages, setDisplayedImages] = useState(initialImages)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const loadMoreImages = () => {
    setIsLoading(true)
    
    setTimeout(() => {
      const remainingImages = additionalImages.length - currentIndex
      const imagesToLoad = Math.min(9, remainingImages)
      const nextImages = additionalImages.slice(currentIndex, currentIndex + imagesToLoad)
      setDisplayedImages(prev => [...prev, ...nextImages])
      setCurrentIndex(prev => prev + imagesToLoad)
      setIsLoading(false)
    }, 1000)
  }

  const hasMoreImages = currentIndex < additionalImages.length

  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: "url(/bg-mine.png)" }}
            />
            <div className="absolute inset-0 bg-emerald-800/50" />
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 2px, transparent 2px),
                  radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 2px, transparent 2px)
                `,
                backgroundSize: "100px 100px",
                animation: "float 20s ease-in-out infinite",
              }}
            />
          </div>

          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="gem-icon w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-800 transform rotate-45 mx-auto mb-8 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent transform -translate-x-full animate-shine" />
            </div>
            <p className="text-amber-400 text-lg mb-4 font-semibold">View Our Gemstone Mine</p>
            <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-6">THE MINE</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Take a virtual tour of our mining operations in Taita Taveta, Kenya, where we extract the world's finest
              Tsavorite gemstones.
            </p>
          </div>
        </section>

        {/* Mine Gallery */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedImages.map((image, index) => (
                <div
                  key={index}
                  className="gallery-item h-80 bg-gradient-to-br from-emerald-400 to-emerald-800 rounded-lg relative overflow-hidden group transition-all duration-500 hover:scale-105"
                  style={{
                    clipPath: "polygon(25px 0%, 100% 0%, calc(100% - 25px) 100%, 0% 100%)",
                  }}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`Mining operation ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            {hasMoreImages && (
              <div className="text-center mt-12">
                <Button onClick={loadMoreImages} disabled={isLoading} className="btn-primary">
                  {isLoading ? "Loading..." : "Load More"}
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Mining Process Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Our Mining Process</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From exploration to extraction, we follow sustainable and ethical mining practices.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {miningSteps.map((step, index) => (
                <div
                  key={index}
                  className="service-card bg-white p-8 rounded-lg shadow-xl border border-emerald-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{
                    clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                  }}
                >
                  <div className="w-16 h-16 bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-2xl font-bold">{step.number}</span>
                  </div>
                  <div className="text-4xl mb-4">{step.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 font-serif mb-4">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageWrapper>
  )
}
