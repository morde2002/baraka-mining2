import PageWrapper from "@/components/layout/page-wrapper"
import Header from "@/components/layout/header"
import Footer from "@/components/layout/footer"

const storyParts = [
  {
    title: "HER OWN WOMAN PART-1",
    content: `On the eve of 5th August 1935, a baby girl was born into the Kinyanjui's family. Unbeknown to them, their new-born child had a bright future despite all the challenges that were to come which conflicted with her culture. The Kinyanjui family decided to name her Elizabeth Wanjiru and this is her story.

Born in the year 1935, gender roles were strictly adhered to by the African communities where women were to stay home and do wifely duties while the men had to go out and search for ways to fend for their families. Despite Mama Wanjiru being raised in such a community, fate had other plans for her.

This lifestyle did not suit Mama Wanjiru because she was curious about what was happening in the outside world and wanted to become successful and independent. After much consideration, Mama Wanjiru decided to take a bold step and leave home in search of a better future for herself and for her generation to come.`,
    image: "/founder.png",
  },
  {
    title: "HER OWN WOMAN PART-2",
    content: `During this time, she would see brokers sell coloured stones not knowing what they were and make money, making her even more curious. With a good reputation as a skilled tailor, Mama Wanjiru attracted more customers and as the nature of women and the love for gossip, they also talked about the coloured stones, and that's when she heard they were called gemstones.

She got so intrigued. she started asking questions and doing her own research on gemstones. After months of research, she learned that her mother land, Kenya, also had gemstones and that is when she thought of returning to her homeland.

After 1963, after Kenya gained its independence, Mama Wanjiru knew it was time for her to relocate. Despite the gender roles preventing her from doing so, Mama Wanjiru was determined. With no one to help her and all odds against her, she decided to do the unthinkable.`,
    image: "/Wanjiru2.jpg",
  },
  {
    title: "HER OWN WOMAN PART-3",
    content: `With only 5 workers by her side, Mama Wanjiru was the only woman in Kenya who practiced mining at that time. Mama Wanjiru faced stiff competition from Greek companies that had already settled in Kenya, they also had all paraphernalia needed, market also and had employed most of the able-bodied Africans and it was hard for Wanjiru to get more employees.

Mama Wanjiru located a mining area that was very deep in the savannah where no one had settled yet. At the time TaitaTaveta was a very arid area that was sparsely populated and there was always a risk of encountering wild animals.

With not enough workforce, Mama Wanjiru was forced to fetch water and cook for her 5 workers daily. TaitaTaveta being a very arid area, finding a water source was next to impossible.`,
    image: "/Wanjiru3.jpg",
  },
]

export default function StoryPage() {
  return (
    <PageWrapper>
      <div className="min-h-screen bg-white">
        <Header />

        {/* Hero Section */}
        <section className="py-24 bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 relative overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 opacity-20 bg-cover bg-center"
              style={{ backgroundImage: "url(/Wanjiru4.jpg)" }}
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
            <h1 className="text-5xl md:text-6xl font-bold text-white font-serif mb-6">Our Story</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              The remarkable journey of Elizabeth Wanjiru, "The Queen of Green," and how she built a mining empire
              against all odds.
            </p>
          </div>
        </section>

        {/* Story Timeline */}
        <section className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
          <div className="container mx-auto px-4">
            <div className="space-y-20">
              {storyParts.map((part, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <div
                      className="bg-white p-8 rounded-lg shadow-xl border border-emerald-100 hover:shadow-2xl transition-all duration-300"
                      style={{
                        clipPath: "polygon(15px 0%, 100% 0%, calc(100% - 15px) 100%, 0% 100%)",
                      }}
                    >
                      <h2 className="text-2xl md:text-3xl font-bold text-emerald-800 font-serif mb-6">{part.title}</h2>
                      <div className="text-gray-700 leading-relaxed space-y-4">
                        {part.content.split("\n\n").map((paragraph, pIndex) => (
                          <p key={pIndex}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                    <div
                      className="relative overflow-hidden rounded-lg shadow-2xl transition-all duration-500 hover:scale-102"
                      style={{
                        clipPath: "polygon(30px 0%, 100% 0%, calc(100% - 30px) 100%, 0% 100%)",
                      }}
                    >
                      <img
                        src={part.image || "/placeholder.svg"}
                        alt={part.title}
                        className="w-full h-96 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-800/30 to-transparent" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Legacy Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div
              className="bg-gradient-to-br from-emerald-50 to-green-50 p-12 rounded-lg shadow-xl border border-emerald-100 text-center"
              style={{
                clipPath: "polygon(30px 0%, 100% 0%, calc(100% - 30px) 100%, 0% 100%)",
              }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-serif mb-6">The Legacy Continues</h2>
              <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto mb-8">
                In 2013, Elizabeth Wanjiru, Queen of Green, had to retire from the company due to her deteriorating
                health condition and passed the mantle down to her daughter Gladwell Wangui. Having a good example set
                for her, Gladwell decided to follow in the footsteps of her mother. The Baraka Mining Company is a
                family business inherited from Elizabeth Mama Wanjiru to her kins, it runs under Gladwell Wangui, her
                husband Christopher Kilio Maina and her brother Moses Kinyanjui.
              </p>
              <p className="text-amber-600 text-xl font-semibold font-serif">"Continuing the Legacy of Excellence"</p>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageWrapper>
  )
}
