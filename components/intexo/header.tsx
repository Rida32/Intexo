"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Phone } from "lucide-react"

const navigation = [
  { name: "AZIENDA", href: "#azienda" },
  { name: "TECNOLOGIE", href: "#tecnologie" },
  { name: "SERVIZI", href: "#servizi" },
  { name: "DEMOLIZIONI", href: "#demolizioni" },
  { name: "AUTORIZZAZIONI", href: "#autorizzazioni" },
]

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)

  const isHome = pathname === "/"

  const getHref = (href: string) => {
    if (isHome) return href
    return `/${href}`
  }

  // Handle soft entry on load
  useEffect(() => {
    setMounted(true)
  }, [])

  // Handle scroll direction for show/hide animation
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Always show at the very top
      if (currentScrollY < 50) {
        setIsVisible(true)
      } 
      // Hide on scroll down, show on scroll up
      else if (currentScrollY > lastScrollY) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 pt-6 px-4 sm:px-6 lg:px-8 transition-all duration-500 ease-in-out ${
        mounted && isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <nav className="flex items-center justify-between gap-4">
          {/* Logo Pill - Fixed height to h-16 to match Nav Pill */}
          <div className="flex-none bg-white rounded-full px-6 h-16 flex items-center shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_4px_6px_-2px_rgba(0,0,0,0.05)] border border-gray-100/50">
            <Link href="/" className="flex items-center">
              <img
                src="/images/logo-intexoY.png"
                alt="Intexo - Commercio Metalli e Leghe"
                className="h-10 sm:h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation Pill - Height matched to h-16 */}
          <div className="hidden lg:flex flex-1 items-center justify-between bg-white rounded-full px-8 h-16 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_4px_6px_-2px_rgba(0,0,0,0.05)] border border-gray-100/50">
            <div className="flex gap-x-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={getHref(item.href)}
                  className="text-[11px] font-medium text-gray-600 hover:text-[#FFE347] tracking-[0.1em] transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-8">
              <a
                href="tel:+390119241117"
                className="flex items-center gap-2 text-[11px] font-medium text-gray-600 hover:text-gray-900 transition-colors tracking-[0.05em]"
              >
                <span>+39 011 9241117</span>
              </a>
              <a
                href={getHref("#contatti")}
                className="bg-[#FFE347] hover:bg-[#e6cc40] text-gray-900 text-[10px] font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105 tracking-wider"
              >
                CONTATTI
              </a>
            </div>
          </div>

          {/* Mobile Menu Trigger Pill - Height matched to h-16 */}
          <div className="lg:hidden bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-sm border border-gray-100/50">
            <button
              type="button"
              className="inline-flex items-center justify-center text-gray-700 hover:text-gray-900 transition-colors"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Apri menu</span>
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu - slide over stays the same logic */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm shadow-2xl transition-transform">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center" onClick={() => setMobileMenuOpen(false)}>
                <img
                  src="/images/logo-intexoY.png"
                  alt="Intexo - Commercio Metalli e Leghe"
                  className="h-12 w-auto"
                />
              </Link>
              <button
                type="button"
                className="rounded-full p-2.5 text-gray-700 hover:bg-gray-100 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Chiudi menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-10 flow-root">
              <div className="space-y-1">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={getHref(item.href)}
                    className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#FFE347] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <a
                  href="tel:+390119241117"
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600"
                >
                  <Phone className="h-5 w-5 text-[#FFE347]" />
                  +39 011 9241117
                </a>
                <a
                  href={getHref("#contatti")}
                  className="block mt-6 bg-[#FFE347] hover:bg-[#e6cc40] text-gray-900 text-sm font-bold px-5 py-4 rounded-xl text-center transition-all active:scale-95 shadow-sm shadow-[#FFE347]/20"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  CONTATTI
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
