"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Gem, Award, Users, Globe } from "lucide-react"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import PageWrapper from "@/components/layout/page-wrapper"

const heroSlides = [
  {
    image: "/hero-slider-1.jpg",
    title: "Premium Tsavorite",
    subtitle: "From Kenya's Heart",
    description: "Sustainable mining and trade of the world's finest green gemstones from the Taita Hills",
  },
  {
    image: "/hero-slider-21.jpg",
    title: "The concealed treasures",
    subtitle: "in the darkest places",
    description: "Discover the beauty hidden beneath the earth",
  },
  {
    image: "/hero-slider-3.jpg",
    title: "From the mines",
    subtitle: "to the market",
    description: "Ethical mining practices for sustainable future",
  },
]

const services = [
  {
    icon: "⛰️",
    title: "Sustainable Mining",
    description: "Responsible extraction practices that preserve our environment and support local communities.",
  },
  {
    icon: "💎",
    title: "Premium Trading",
    description: "Direct access to the finest tsavorite gemstones with certified authenticity and quality.",
  },
  {
    icon: "🏆",
    title: "Expert Consultation",
    description: "Professional guidance on gemstone selection, grading, and market valuation.",
  },
  {
    icon: "🌍",
    title: "Global Export",
    description: "Secure, insured shipping worldwide with complete documentation and certification.",
  },
]

const stats = [
  { icon: Award, label: "Years Experience", value: "15+" },
  { icon: Gem, label: "Premium Gems", value: "500+" },
  { icon: Globe, label: "Countries Served", value: "25+" },
  { icon: Users, label: "Sustainable", value: "100%" },
]

const featuredGems = [
  {
    id: "round-cut",
    image: "/service-1.png",
    title: "Imperial Tsavorite",
    description: "5.2 carats • Exceptional clarity",
    grade: "Premium Grade AAA",
  },
  {
    id: "pear-shaped",
    image: "/service-2.png",
    title: "Mint Tsavorite",
    description: "3.8 carats • Perfect cut",
    grade: "Premium Grade AA+",
  },
  {
    id: "emerald-shaped",
    image: "/service-3.jpg",
    title: "Forest Tsavorite",
    description: "7.1 carats • Museum quality",
    grade: "Premium Grade AAA+",
  },
]

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-400 to-emerald-200">
          {/* Animated Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-800/90 via-emerald-700/90 to-emerald-600/90" />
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

          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className="absolute inset-0 bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
            </div>
          ))}

          <div className="relative z-10 flex items-center justify-center min-h-screen text-center text-white px-4">
            <div className="max-w-4xl">
              {/* Gem Icon */}
              <div className="gem-icon w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-800 transform rotate-45 mx-auto mb-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/30 to-transparent transform -translate-x-full animate-shine" />
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif mb-6 leading-tight">
                {heroSlides[currentSlide].title}
                <br />
                <span className="text-amber-400">{heroSlides[currentSlide].subtitle}</span>
              </h1>
              <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-2xl mx-auto">
                {heroSlides[currentSlide].description}
              </p>

              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/gems" className="btn-primary">
                  Explore Our Gems
                </Link>
                <Link href="/story" className="btn-secondary">
                  Our Story
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/30 backdrop-blur-sm text-white hover:bg-emerald-600/50 transition-all rounded-full"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/30 backdrop-blur-sm text-white hover:bg-emerald-600/50 transition-all rounded-full"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Our Expertise</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                From earth to market, we handle every aspect of premium gemstone procurement
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="service-card bg-white p-8 rounded-lg shadow-xl border border-emerald-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{
                    clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                  }}
                >
                  <div
                    className={`service-icon w-16 h-16 mx-auto mb-6 rounded-lg flex items-center justify-center text-3xl text-white ${
                      index % 2 === 0 ? "bg-emerald-800" : "bg-amber-500"
                    }`}
                  >
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 font-serif mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Collection */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Featured Collection</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Handpicked premium tsavorite gemstones showcasing nature's finest artistry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredGems.map((gem, index) => (
                <Link key={index} href={`/gems/${gem.id}`}>
                  <div
                    className="gallery-item h-96 bg-gradient-to-br from-emerald-400 to-emerald-800 rounded-lg relative overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
                    style={{
                      clipPath: "polygon(25px 0%, 100% 0%, calc(100% - 25px) 100%, 0% 100%)",
                    }}
                  >
                    <img src={gem.image || "/placeholder.svg"} alt={gem.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-8 left-8 text-white">
                      <h3 className="text-2xl font-bold font-serif mb-2">{gem.title}</h3>
                      <p className="text-white/80 mb-2">{gem.description}</p>
                      <div className="text-amber-400 font-semibold">{gem.grade}</div>
                    </div>
                    <div className="absolute top-8 right-8 text-3xl text-amber-400">💎</div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link href="/gems" className="btn-primary">
                View Complete Collection
              </Link>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-800 rounded-full mb-4">
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-amber-500 font-serif mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="py-24 bg-gray-50 relative">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: "url(/images/about-banner.jpg)" }}
          />
          <div className="relative z-10 container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="text-8xl text-emerald-600 font-serif mb-8">"</div>
              <blockquote className="text-2xl md:text-3xl text-gray-800 font-serif mb-8 leading-relaxed italic">
                The true beauty of a gemstone lies not just in its outward appearance, but in the stories it holds and
                the emotions it evokes
              </blockquote>
              <div className="flex justify-center space-x-3 mb-8">
                <div className="w-3 h-3 bg-emerald-600 rounded-full transform rotate-45" />
                <div className="w-2 h-2 bg-amber-500 rounded-full transform rotate-45" />
                <div className="w-4 h-4 bg-emerald-600 rounded-full transform rotate-45" />
                <div className="w-2 h-2 bg-amber-500 rounded-full transform rotate-45" />
                <div className="w-3 h-3 bg-emerald-600 rounded-full transform rotate-45" />
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageWrapper>
  )
}
