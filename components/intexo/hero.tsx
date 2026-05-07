"use client"

import { Settings, Users, TrendingUp } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const features = [
  {
    icon: Settings,
    title: "TECNOLOGIA INTEGRATA",
    description: "Sistemi all'avanguardia per la macinazione e separazione dei rottami."
  },
  {
    icon: Users,
    title: "CONTO TERZI",
    description: "Soluzioni su misura per industria e operatori del riciclo."
  },
  {
    icon: TrendingUp,
    title: "ALTA RESA",
    description: "Tecniche avanzate per massimizzare il valore di ogni lotto."
  }
]

export function Hero() {

  return (
    <>
      <section className="relative min-h-[90vh] lg:min-h-screen overflow-hidden bg-white pt-24 lg:pt-32 pb-20 flex flex-col justify-center">

        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Overlay to ensure content remains readable */}
        <div className="absolute inset-0 bg-gray-900/40 z-0" />

        {/* Liquid aluminum texture background (Commented out as requested) */}
        {/* 
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: 'url(/images/aluminum-texture2.png)',
          backgroundSize: '200% 200%',
          backgroundPosition: 'center',
          filter: 'blur(8px)',
          animation: 'liquidFlow 15s ease-in-out infinite',
        }}
      />
      <style jsx>{`
        @keyframes liquidFlow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
      */}

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 w-full">

          {/* Top Section: Text and Image Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left Column: Text */}
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
                <ScrollReveal variant="fadeLeft" className="block">
                  LAVORAZIONI
                </ScrollReveal>
                <ScrollReveal variant="fadeRight" delay={0.15} className="block">
                  <span className="text-[#FFE347]">PROFESSIONALI</span>
                </ScrollReveal>
                <ScrollReveal variant="fadeLeft" delay={0.3} className="block">
                  ROTTAMI DI ALLUMINIO
                </ScrollReveal>
              </h1>

              <ScrollReveal variant="fadeUp" delay={0.45}>
                <p className="mt-8 text-base lg:text-lg text-white max-w-xl leading-relaxed">
                  Tecnologie di macinazione, granulazione e separazione per massimizzare
                  la resa metallurgica e il valore commerciale dei materiali.
                </p>
              </ScrollReveal>

              {/* CTA Buttons */}
              <ScrollReveal variant="fadeUp" delay={0.6}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#contatti"
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#FFE347] text-gray-900 font-semibold text-sm rounded-full hover:bg-[#e6cc40] transition-colors shadow-sm hover:shadow-md"
                  >
                    Contattaci ora
                  </a>
                  <a
                    href="#tecnologie"
                    className="inline-flex items-center justify-center px-6 py-3 bg-white border border-gray-200 text-gray-700 font-semibold text-sm rounded-full hover:bg-gray-50 transition-colors shadow-sm hover:shadow-md"
                  >
                    Le nostre tecnologie
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Image */}
            {/* <ScrollReveal variant="fadeUp" delay={0.2} className="relative h-[350px] sm:h-[450px] lg:h-[600px] w-full rounded-[2rem] lg:rounded-[3rem] overflow-hidden shadow-2xl">
            <img
              src="/images/hero.png"
              alt="Intexo Headquarters"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-transparent" />
          </ScrollReveal> */}

          </div>
        </div>
      </section>

      {/* Feature Cards separated from Hero video area */}
      <section className="relative z-20 bg-gray-50 py-16 border-t border-gray-100 ">
        <div className="mx-auto max-w-5xl px-6 lg:px-6">
          <ScrollReveal
            variant="staggerContainer"
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <ScrollReveal
                key={feature.title}
                variant="staggerItem"
                className="group bg-white border border-gray-100 rounded-3xl p-8 lg:p-10 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col items-start gap-6 sm:aspect-square"
              >
                <ScrollReveal delay={0.2} className="shrink-0 w-14 h-14 rounded-full bg-[#FFE347] text-gray-900 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                  <feature.icon className="w-6 h-6" />
                </ScrollReveal>
                <ScrollReveal delay={0.3}>
                  <h3 className="text-gray-900 font-extrabold text-[15px] tracking-wider mb-3 uppercase leading-tight">
                    {feature.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </ScrollReveal>
              </ScrollReveal>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
