"use client"

import { FadeIn } from "./scroll-animations"

const plants = [
  {
    title: "MULINO DI GRANULAZIONE",
    description: "Impianto dedicato alla scomposizione di radiatori rame-alluminio e tappi alluminio-plastica. Separazione multimateriale ad alta efficienza.",
  },
  {
    title: "MULINO A CATENA PER CARTER",
    description: "Progettato per carter complessi con presenza di ferrosi, plastiche e inox. Rotore a catene ad alto impatto.",
  },
  {
    title: "MACINATORI PER LASTRE",
    description: "Terminator 5000S e RB3000 per la riduzione volumetrica controllata. Gestione materiali leggeri e voluminosi.",
  },
  {
    title: "PRESSATURA INDUSTRIALE",
    description: "Produzione di pacchi compatti su bancale con deferrizzazione integrata. Miglior resa nel trasporto e stoccaggio.",
  }
]

export function Plants() {
  return (
    <section id="tecnologie" className="relative py-20 lg:py-28 bg-white">
      {/* Aluminum texture background */}
      <div 
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: 'url(/images/aluminum-texture2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <FadeIn>
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            IMPIANTI DI<br />
            <span className="text-[#FFE347] relative inline-block">
              ECCELLENZA
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
            </span>
          </h2>
        </div>
        </FadeIn>

        {/* Plants grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {plants.map((plant, index) => (
            <FadeIn key={plant.title} delay={index * 100}>
              <div 
                className="bg-white rounded-2xl overflow-hidden shadow-sm flex h-full min-h-[180px] border border-gray-100/50 hover:shadow-md transition-all duration-300"
              >
                {/* Main Body */}
                <div className="flex-1 p-5 flex flex-col justify-center">
                  <h3 className="text-[13px] font-bold text-gray-900 tracking-wide mb-2 uppercase">
                    {plant.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {plant.description}
                  </p>
                </div>

                {/* Right Side Panel */}
                <div className="w-12 bg-[#FFE347] flex flex-col">
                  {/* Number area - slightly darker top as per reference */}
                  <div className="h-12 flex items-center justify-center bg-black/10 text-gray-900 font-bold text-lg">
                    {index + 1}
                  </div>
                  {/* Remaining panel area */}
                  <div className="flex-1" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
