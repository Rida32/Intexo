"use client"

import Link from "next/link"
import { Facebook, Linkedin, Instagram } from "lucide-react"

const navigation = [
  { name: "Azienda", href: "#azienda" },
  { name: "Tecnologie", href: "#tecnologie" },
  { name: "Servizi", href: "#servizi" },
  { name: "Demolizioni", href: "#demolizioni" },
  { name: "Autorizzazioni", href: "#autorizzazioni" },
]

const legals = [
  { name: "NOTE LEGALI E CONDIZIONI", href: "/terms-and-conditions" },
  { name: "POLITICA PRIVACY", href: "/privacy-policy" },
]

export function Footer() {
  return (
    <footer className="bg-black text-gray-400 border-t border-gray-900">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-6 bg-white p-3 rounded-lg">
              <img
                // src="/images/logo-intexo.png"
                src="/images/logo-intexoY.png"
                alt="Intexo - Commercio Metalli e Leghe"
                className="h-10 w-auto"
              />
            </Link>

            {/* Social icons */}
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-gray-500 hover:text-[#FFE347] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-[#FFE347] transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-[#FFE347] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.15em] mb-4">Menu</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-[#FFE347] transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.15em] mb-4">Note Legali</h3>
            <ul className="space-y-2">
              {legals.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm hover:text-[#FFE347] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.15em] mb-4">Sede Legale</h3>
            <p className="text-sm">
              Via C. Colombo 7,<br />
              10070, Robassomero (TO)
            </p>
            <p className="text-sm mt-4">
              P.IVA IT10194360011
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-900">
          <p className="text-xs text-gray-500 text-center">
            &copy; 2026 Intexo SRL - Tutti i diritti riservati
          </p>
        </div>
      </div>
    </footer>
  )
}
