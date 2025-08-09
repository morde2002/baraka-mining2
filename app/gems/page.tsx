import PageWrapper from "@/components/layout/page-wrapper"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"
import Link from "next/link"

const gemCuts = [
  {
    id: "round-cut",
    image: "/round cut.jpg",
    title: "Round Cut",
    description: "Classic round brilliant cut showcasing maximum sparkle",
  },
  {
    id: "pear-shaped",
    image: "/pear shaped tsavorite cut.jpg",
    title: "Pear Shaped Tsavorite Cut",
    description: "Elegant teardrop shape combining round and marquise cuts",
  },
  {
    id: "trilliant-shaped",
    image: "/trilliant shaped tsavorite cut.jpg",
    title: "Trilliant Shaped Tsavorite Cut",
    description: "Triangular cut with brilliant faceting for exceptional fire",
  },
  {
    id: "oval-shaped",
    image: "/oval shaped tsavorite cut.jpg",
    title: "Oval Shaped Tsavorite Cut",
    description: "Elongated oval shape creating an elegant appearance",
  },
  {
    id: "emerald-shaped",
    image: "/emerald shaped tsavorite cut.jpg",
    title: "Emerald Shaped Tsavorite Cut",
    description: "Rectangular step cut highlighting clarity and color",
  },
  {
    id: "cushion-shaped",
    image: "/cushion shaped cut tsavorite.jpg",
    title: "Cushion Shaped Tsavorite Cut",
    description: "Square cut with rounded corners for vintage appeal",
  },
]

const roughTsavorites = [
  {
    image: "/rough-tsavorite1.jpg",
    title: "Premium Rough Tsavorite",
  },
  {
    image: "/rough-tsavorite2.jpg",
    title: "Natural Tsavorite Crystal",
  },
  {
    image: "/rough-tsavorite3.jpg",
    title: "Raw Tsavorite Specimen",
  },
]

export default function GemsPage() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: "url(/service-1.png)" }}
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
            <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-6">OUR GEMS</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover our exquisite collection of premium Tsavorite gemstones, each carefully cut and polished to
              perfection.
            </p>
          </div>
        </section>

        {/* Cut Gems Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gemCuts.map((gem, index) => (
                <Link key={index} href={`/gems/${gem.id}`}>
                  <div
                    className="gallery-item h-96 bg-gradient-to-br from-emerald-400 to-emerald-800 rounded-lg relative overflow-hidden cursor-pointer transition-all duration-500 hover:scale-105"
                    style={{
                      clipPath: "polygon(25px 0%, 100% 0%, calc(100% - 25px) 100%, 0% 100%)",
                    }}
                  >
                    <img src={gem.image || "/placeholder.svg"} alt={gem.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute bottom-8 left-8 right-8">
                      <h3 className="text-xl font-bold text-white font-serif mb-2">{gem.title}</h3>
                      <p className="text-white/80 text-sm mb-4">{gem.description}</p>
                      <div className="text-amber-400 font-medium">View Details →</div>
                    </div>
                    <div className="absolute top-8 right-8 text-3xl text-amber-400">💎</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Rough Tsavorites Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Rough Tsavorites</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Natural, uncut Tsavorite crystals in their raw form, showcasing the beauty of nature's creation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {roughTsavorites.map((gem, index) => (
                <div
                  key={index}
                  className="gallery-item h-80 bg-gradient-to-br from-emerald-400 to-emerald-800 rounded-lg relative overflow-hidden group transition-all duration-500 hover:scale-105"
                  style={{
                    clipPath: "polygon(25px 0%, 100% 0%, calc(100% - 25px) 100%, 0% 100%)",
                  }}
                >
                  <img
                    src={gem.image || "/placeholder.svg"}
                    alt={gem.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-white font-semibold text-lg font-serif">{gem.title}</h3>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Link href="/contact" className="btn-primary">
                Inquire About Our Gems
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageWrapper>
  )
}
