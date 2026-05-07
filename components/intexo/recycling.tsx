"use client"

import { Leaf, Factory } from "lucide-react"

export function Recycling() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 uppercase">
            <span>RICICLO</span>{" "}
            <span className="text-gray-900 relative inline">
              RESPONSABILE
              {/* <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span> */}
            </span>
          </h2>
          <p className="mt-6 text-gray-500 max-w-2xl mx-auto">
            Il riciclo metalli non e un servizio, ma un investimento nel futuro industriale.
          </p>
        </div>

        {/* Icons */}
        <div className="flex justify-center gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFE347] flex items-center justify-center mx-auto mb-3">
              <Leaf className="h-7 w-7 text-gray-900" />
            </div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Sostenibilita</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFE347] flex items-center justify-center mx-auto mb-3">
              <Factory className="h-7 w-7 text-gray-900" />
            </div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Economia Circolare</p>
          </div>
        </div>
      </div>
    </section>
  )
}
