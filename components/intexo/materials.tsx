"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

const materials = [
  "Leghe di alluminio da fonderia",
  "Profili leghe e leghe nobili oleose",
  "Carter taglio, carter olii",
  "Rottame misto alluminio",
  "Lastre offset da stampa",
  "Truciolo e cascami di tornitura",
  "Cavi e conduttori in alluminio",
  "Radiatori auto ed industriali",
]

export function Materials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col"
          >
            {/* Header Group */}
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 relative inline-block">
                MATERIALI
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
              </h2>
              <p className="mt-8 text-lg text-gray-600 leading-relaxed">
                Trattiamo una vasta gamma di rottami metallici con processi automatizzati
                per garantire la massima separazione dei materiali.
              </p>
            </div>

            {/* Materials list */}
            <ul className="space-y-4">
              {materials.map((material, index) => (
                <motion.li
                  key={material}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  className="flex items-start gap-4"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FFE347] flex items-center justify-center mt-0.5 transition-colors">
                    <Check className="w-3.5 h-3.5 text-black" />
                  </div>
                  <span className="text-gray-700 font-medium">{material}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Images Column */}
          <div className="grid grid-cols-2 gap-4 lg:gap-6">
            <img
              src="/images/materials-1.jpg"
              alt="Rottami alluminio"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            />
            <img
              src="/images/materials-2.jpg"
              alt="Tappi alluminio"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            />
            <img
              src="/images/materials-3.jpg"
              alt="Balle alluminio pressato"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            />
            <img
              src="/images/materials-4.jpg"
              alt="Rottami ferrosi"
              className="w-full h-48 sm:h-64 object-cover rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
