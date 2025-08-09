import PageWrapper from "@/components/layout/page-wrapper"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

const values = [
  {
    letter: "E",
    title: "Excellence",
    description: "We strive for excellence in every aspect of our operations, from mining to customer service.",
  },
  {
    letter: "I",
    title: "Integrity",
    description: "We conduct our business with honesty, transparency, and ethical practices.",
  },
  {
    letter: "S",
    title: "Sustainability",
    description: "We are committed to sustainable mining practices that protect our environment.",
  },
]

const leadership = [
  {
    name: "Mama Wanjiru",
    role: "Founder",
    image: "/founder.png",
    description:
      "The visionary founder who broke barriers and established Baraka Mining as a leading gemstone company in Kenya.",
  },
  {
    name: "Gladwell Wangui",
    role: "Managing Director",
    image: "/mrs-kilio.jpg",
    description: "Following in her mother's footsteps, she leads the company with the same passion and dedication.",
  },
  {
    name: "Christopher Kilio Maina",
    role: "Director",
    image: "/mr-kilio.jpg",
    description: "Brings expertise in operations and international business development to the company.",
  },
]

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: "url(/Wanjiru7.jpg)" }}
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
            <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-6">About Us</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Learn about our journey, our values, and the people behind Baraka Mining & Minerals LTD.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-emerald-600 text-lg mb-4 font-semibold">Our Story</p>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">
                  Every Journey Tells a Story
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  This story is based on true life events embracing an African woman whose upbringing and will to be
                  successful in life had so many obstacles and difficulties but armed with the attitude of welcoming
                  changes, was able to take on challenges that came with the African customary law and was able to
                  conquer all and provide an example for all her generations to come.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Founded by the remarkable Elizabeth Wanjiru, known as "The Queen of Green," Baraka Mining & Minerals
                  LTD has been a pioneer in the Kenyan gemstone industry for over four decades.
                </p>
              </div>
              <div className="space-y-6">
                <div
                  className="bg-white p-6 rounded-lg shadow-xl border border-emerald-100"
                  style={{
                    clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                  }}
                >
                  <img
                    src="/mr-and-mrs-kilio.jpg"
                    alt="Mr and Mrs Kilio - Directors"
                    className="w-full h-44 object-cover rounded-lg mb-4"
                  />
                  <p className="text-gray-900 text-center font-semibold">
                    Mr and Mrs Kilio - Directors Baraka Mining Ltd
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Our Leadership</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Meet the visionary leaders who continue the legacy of excellence in gemstone mining.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {leadership.map((leader, index) => (
                <div
                  key={index}
                  className="service-card bg-white p-8 rounded-lg shadow-xl border border-emerald-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{
                    clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                  }}
                >
                  <img
                    src={leader.image || "/placeholder.svg"}
                    alt={leader.name}
                    className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-emerald-100"
                  />
                  <h3 className="text-xl font-bold text-gray-900 font-serif mb-2">{leader.name}</h3>
                  <p className="text-emerald-600 mb-3 font-semibold">{leader.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{leader.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-6">Our Values</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="service-card bg-white p-8 rounded-lg shadow-xl border border-emerald-100 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{
                    clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                  }}
                >
                  <div className="w-16 h-16 bg-emerald-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-white text-2xl font-bold">{value.letter}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 font-serif mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
