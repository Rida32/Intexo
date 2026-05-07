"use client"

import { Truck, Users, ClipboardList, Wrench } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

const features = [
  {
    icon: Truck,
    title: "LOGISTICA PROPRIETARIA",
    description: "Flotta di mezzi e container per un controllo completo della filiera.",
  },
  {
    icon: Users,
    title: "PERSONALE QUALIFICATO",
    description: "Operatori formati per intervenire in condizioni complesse.",
  },
  {
    icon: ClipboardList,
    title: "PIANIFICAZIONE TECNICA",
    description: "Sopralluoghi e valutazioni per tempi certi.",
  },
  {
    icon: Wrench,
    title: "DOTAZIONE OPERATIVA",
    description: "Mezzi e attrezzature per ogni tipo di intervento.",
  },
]

export function Demolitions() {
  return (
    <section id="demolizioni" className="relative py-20 lg:py-28 bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-30">
        <img 
          src="/images/demolizioni-lavoro.jpg" 
          alt="" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image placeholder */}
          <ScrollReveal variant="fadeLeft" className="hidden lg:block">
            <img 
              src="/images/demolizioni-lavoro.jpg" 
              alt="Demolizioni industriali" 
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
            />
          </ScrollReveal>

          {/* Right content */}
          <div>
            <ScrollReveal variant="fadeUp">
              <div className="text-xs text-[#FFE347] tracking-widest uppercase mb-4 font-semibold">
                SOLUZIONI COMPLETE
              </div>
            </ScrollReveal>
            
            <ScrollReveal variant="fadeUp" delay={0.1}>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight">
                DEMOLIZIONI<br />
                <span className="text-[#FFE347]">E SMONTAGGI</span>
              </h2>
            </ScrollReveal>
            
            <ScrollReveal variant="fadeUp" delay={0.2}>
              <p className="mt-6 text-gray-400 leading-relaxed max-w-xl">
                INTEXO ha sviluppato nel tempo una solida competenza nelle demolizioni 
                industriali, proponendosi come partner unico in grado di gestire 
                l&apos;intero ciclo operativo.
              </p>
            </ScrollReveal>

            {/* Feature cards */}
            <ScrollReveal 
              variant="staggerContainer" 
              className="mt-12 grid grid-cols-2 gap-5"
              delay={0.3}
            >
              {features.map((feature) => (
                <ScrollReveal 
                  key={feature.title}
                  variant="staggerItem"
                  className="bg-gray-900/60 backdrop-blur-xl border border-white/[0.12] rounded-2xl p-6 transition-all duration-300 hover:bg-gray-900/80 hover:border-[#FFE347]/30 shadow-2xl shadow-black/50 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FFE347]/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-lg shadow-[#FFE347]/5">
                    <feature.icon className="h-6 w-6 text-[#FFE347]" />
                  </div>
                  <h3 className="font-bold text-white text-[11px] tracking-widest uppercase mb-2.5">{feature.title}</h3>
                  <p className="text-[11px] text-gray-400 leading-relaxed font-medium">{feature.description}</p>
                </ScrollReveal>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
