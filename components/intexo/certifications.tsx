"use client"

import { useState } from "react"
import { Award, FileCheck, FileText, Download, QrCode, Eye, File } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const categories = [
  {
    id: "stoccaggio",
    label: "AUTORIZZAZIONI STOCCAGGIO",
    icon: Award,
    files: [
      {
        name: "Autorizzazione Stoccaggio",
        description: "Autorizzazione integrata per l'esercizio dell'attività di stoccaggio e recupero metalli.",
        href: "/documents/autorizzazione-stoccaggio.pdf"
      }
    ]
  },
  {
    id: "trasporto",
    label: "AUTORIZZAZIONE TRASPORTO",
    icon: FileCheck,
    files: [
      {
        name: "Autorizzazione Trasporto",
        description: "Iscrizione all'Albo Nazionale Gestori Ambientali per il trasporto di rifiuti.",
        href: "/documents/autorizzazione-trasporto.pdf"
      }
    ]
  },
  {
    id: "qualita",
    label: "POLITICA QUALITA",
    icon: FileText,
    files: [
      {
        name: "Certificato UE 333/2011",
        description: "Regolamento che stabilisce i criteri per i rottami metallici.",
        href: "/documents/certificato-333.pdf"
      },
      {
        name: "Certificato ISO 9001",
        description: "Sistema di gestione per la qualità dei processi industriali.",
        href: "/documents/certificato-iso-9001.pdf"
      }
    ]
  },
  {
    id: "albo",
    label: "QR CODE ALBO GESTORI",
    icon: QrCode,
    files: [
      {
        name: "Attestato QR Code",
        description: "Attestato QR Code per la verifica immediata delle autorizzazioni ambientali.",
        href: "/documents/attestato-qr-code.pdf"
      }
    ]
  }
]

export function Certifications() {
  const [activeTab, setActiveTab] = useState<string | null>(null)

  const selectedCategory = categories.find(c => c.id === activeTab)

  return (
    <section id="autorizzazioni" className="relative py-20 bg-white overflow-hidden">
      {/* Aluminum texture background */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'url(/images/aluminum-texture2.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            AUTORIZZAZIONI
            <span className="text-gray-900 relative inline-block">
              E COMPLIANCE
              {/* <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span> */}
            </span>
          </h2>
          <p className="mt-6 text-gray-500 max-w-xl">
            Operiamo nel rispetto delle normative ambientali e di sicurezza.
            Tutta la documentazione è disponibile per uffici tecnici e responsabili ambiente.
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon
            const isActive = activeTab === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(isActive ? null : cat.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap text-xs font-semibold tracking-wide border ${isActive
                  ? 'bg-[#FFE347] border-[#FFE347] text-gray-900 shadow-lg'
                  : 'bg-[#FFE347] border-[#FFE347] text-gray-900 hover:bg-[#ffe866]'
                  }`}
              >
                <Icon className="h-4 w-4 text-gray-900" />
                {cat.label}
                <Download className={`h-4 w-4 transition-transform text-gray-900 ${isActive ? 'rotate-180' : 'opacity-60'}`} />
              </button>
            )
          })}
        </div>

        {/* Document Panel */}
        <AnimatePresence mode="wait">
          {selectedCategory && (
            <motion.div
              key={selectedCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-gray-50/50 border border-gray-100 rounded-3xl p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {selectedCategory.files.map((file, idx) => (
                  <motion.div
                    key={file.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1, duration: 0.3 }}
                    className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:border-[#ffe866] transition-all flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="p-3 bg-[#FFE347] rounded-xl text-gray-900 transition-colors">
                        <File className="h-6 w-6" />
                      </div>
                      <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase bg-gray-50 px-2 py-1 rounded">
                        PDF 1.2 MB
                      </span>
                    </div>

                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900 mb-2 leading-tight">
                        {file.name}
                      </h4>
                      <p className="text-xs text-gray-500 leading-relaxed mb-6">
                        {file.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                      <a
                        href={file.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg text-xs font-semibold hover:bg-gray-800 transition-colors"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Visualizza
                      </a>
                      <a
                        href={file.href}
                        download
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFE347] text-gray-900 rounded-lg text-xs font-semibold hover:bg-[#ffe866] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Scarica
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
