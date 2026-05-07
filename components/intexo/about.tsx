"use client"

import { useEffect, useState, useRef } from "react"
import { FadeIn } from "./scroll-animations"

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCount(0)
          setIsVisible(true)
        } else {
          setIsVisible(false)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = end / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [end, isVisible])

  return (
    <div ref={ref} className="text-5xl sm:text-6xl font-bold text-gray-900">
      {count.toLocaleString()}<span className="text-[#FFE347]">{suffix}</span>
    </div>
  )
}

export function About() {
  return (
    <section id="azienda" className="relative py-20 lg:py-28 bg-white">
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
        {/* Experience section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <FadeIn direction="left"><div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-[#ffe866] bg-[#FFE347] mb-6">
              <span className="text-black text-xs font-semibold tracking-wider uppercase">
                Dal 1960
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-[1.15]">
              OLTRE SESSANT&apos;ANNI<br />
              <span className="text-[#FFE347] relative inline-block">
                DI ESPERIENZA
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
              </span>
            </h2>
            <div className="mt-8 space-y-4">
              <p className="text-black leading-relaxed">
                INTEXO S.r.l. rappresenta l&apos;evoluzione moderna di una tradizione familiare 
                nel settore del recupero e della valorizzazione dei metalli non ferrosi.
              </p>
              <p className="text-black leading-relaxed">
                La nostra specializzazione nell&apos;alluminio ci permette di offrire processi 
                ad alta selettività, prodotti con parametri costanti e output idonei per 
                fonderie, raffinerie e operatori del riciclo avanzato.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div>
                <AnimatedCounter end={4000} suffix="mq" />
                <p className="mt-2 text-black text-sm">Stabilimento Robassomero</p>
              </div>
              <div>
                <AnimatedCounter end={2000} suffix="mq" />
                <p className="mt-2 text-black text-sm">Area Coperta</p>
              </div>
            </div>

            {/* Big stat box */}
            <div className="mt-8 bg-[#FFE347] rounded-2xl p-6 inline-block hover-lift">
              <div className="text-gray-900 text-3xl font-bold">15.000 TON</div>
              <p className="text-gray-900/70 text-sm mt-1">Produzione Annuale</p>
            </div>
          </div></FadeIn>
          
          {/* Right side - Image */}
          <FadeIn direction="right" delay={200}><div className="relative">
            <img 
              src="/images/edificio-intexo.jpg" 
              alt="Edificio Intexo" 
              className="w-full h-[500px] object-cover rounded-2xl"
            />
          </div></FadeIn>
        </div>

        {/* Capacità Produttive */}
        <div className="py-16 bg-gray-50 -mx-6 lg:-mx-8 px-6 lg:px-8 rounded-3xl">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">CAPACITA PRODUTTIVE</h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Volumi e tipologie di materiali gestiti con processi industriali certificati.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-8 lg:gap-12 max-w-4xl mx-auto">
            <div className="text-center">
              <AnimatedCounter end={5000} />
              <div className="w-16 h-1 bg-[#FFE347] mx-auto mt-3 mb-3"></div>
              <p className="text-gray-500 text-sm">TONNELLATE ANNO</p>
              <p className="text-gray-500 text-[14px] mt-2">Conto terzi per partner industriali</p>
            </div>
            <div className="text-center">
              <AnimatedCounter end={5000} />
              <div className="w-16 h-1 bg-[#FFE347] mx-auto mt-3 mb-3"></div>
              <p className="text-gray-500 text-sm">TONNELLATE ANNO</p>
              <p className="text-gray-500 text-[14px] mt-2">Lavorazione e commercializzazione</p>
            </div>
            <div className="text-center">
              <AnimatedCounter end={3000} />
              <div className="w-16 h-1 bg-[#FFE347] mx-auto mt-3 mb-3"></div>
              <p className="text-gray-500 text-sm">TONNELLATE ANNO</p>
              <p className="text-gray-500 text-[14px] mt-2">Solo commercializzazione</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
