"use client"

import { Check, Factory, Recycle, Car, Cpu, Flame, Coins } from "lucide-react"
import { motion } from "framer-motion"

const offerings = [
  "Capacita produttiva immediatamente disponibile",
  "Lavorazioni personalizzabili per target di output",
  "Processi tracciati e certificazioni industriali",
  "Assistenza tecnica nella definizione dei cicli",
  "Lavorazione su piccoli, medi e grandi lotti",
]

const clients = [
  { icon: Factory, label: "Industria e Produttori di scarti metallici" },
  { icon: Recycle, label: "Recuperatori rottami" },
  { icon: Car, label: "Autodemolitori" },
  { icon: Cpu, label: "Gestori RAEE" },
  { icon: Flame, label: "Fonderie" },
  { icon: Coins, label: "Commercianti metalli" },
]

export function Services() {
  return (
    <section id="servizi" className="relative py-20 lg:py-28 bg-white overflow-hidden">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 uppercase block">
            <span>I NOSTRI</span>{" "}
            <span className="text-[#FFE347] relative inline">
              SERVIZI
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* What we offer */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-xs font-bold text-black tracking-[0.15em] uppercase mb-6">
              COSA OFFRIAMO
            </h3>
            <ul className="space-y-4">
              {offerings.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-[#FFE347] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="h-3 w-3 text-black" />
                  </div>
                  <span className="text-black font-[14px]">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Ideal clients */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h3 className="text-xs font-bold text-black tracking-[0.15em] uppercase mb-6">
              CLIENTI IDEALI
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {clients.map((client, index) => (
                <motion.div
                  key={client.label}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center gap-4 rounded-xl bg-gray-50 border border-gray-100 p-5 hover:border-[#ffe866] hover-lift transition-all h-full min-h-[4.5rem] lg:min-h-[5rem]"
                >
                  <div className="flex-shrink-0">
                    <client.icon className="h-6 w-6 text-[#FFE347]" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium leading-snug">
                    {client.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
