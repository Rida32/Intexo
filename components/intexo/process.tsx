"use client"

import { Check } from "lucide-react"
import { motion } from "framer-motion"

const steps = [
  { number: "01", label: "PRE-SELEZIONE" },
  { number: "02", label: "RIDUZIONE VOLUMETRICA" },
  { number: "03", label: "DEFERRIZZAZIONE" },
  { number: "04", label: "SEPARAZIONE PLASTICHE" },
  { number: "05", label: "GRANULAZIONE" },
  { number: "06", label: "PRESSATURA" },
]

const benefits = [
  "MAGGIORE PUREZZA DEI MATERIALI",
  "MINORE PERDITA IN FASE DI FUSIONE",
  "PARAMETRI COSTANTI E TRACCIABILI",
  "VALORE COMMERCIALE SUPERIORE",
]

export function Process() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left side - Title and benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              LA CATENA DI<br />
              <span className="text-[#FFE347] relative inline-block">
                VALORIZZAZIONE
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
              </span>
            </h2>
            <p className="mt-6 text-gray-500 leading-relaxed">
              I nostri processi sono studiati per trasformare il rottame in una materia
              prima secondaria di altissima qualita per le fonderie.
            </p>

            {/* Benefits list */}
            <ul className="mt-8 space-y-3">
              {benefits.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                  className="flex items-center gap-3 text-sm text-gray-700"
                >
                  <div className="w-5 h-5 rounded-full bg-[#FFE347] flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-black" />
                  </div>
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right side - Steps grid */}
          <div className="grid grid-cols-2 gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index, duration: 0.5, ease: "easeOut" }}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:border-[#FFE347] hover:shadow-md transition-all"
              >
                <span className="text-[#FFE347] font-bold text-2xl">{step.number}</span>
                <h3 className="mt-3 text-gray-900 font-semibold text-xs tracking-wide">
                  {step.label}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
