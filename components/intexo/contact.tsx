"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { notifications } from "@/lib/notifications"

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      notifications.success("Richiesta inviata!")
      setFormData({ name: "", email: "", phone: "", company: "", message: "" })
    } catch (error) {
      notifications.error("Errore nell'invio")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contatti" className="py-20 bg-black">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Company info */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-8">
              INTEXO<br />S.R.L.
            </h2>
            
            <p className="text-gray-400 leading-relaxed mb-8">
              Siamo pronti a valorizzare i tuoi rottami. Contattaci per una 
              quotazione personalizzata o un sopralluogo tecnico.
            </p>

            {/* Contact details */}
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#FFE347] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white">Via C. Colombo 7</p>
                  <p className="text-gray-400">10070 Robassomero (TO)</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-[#FFE347] flex-shrink-0" />
                <a href="tel:+390119241117" className="text-white hover:text-[#FFE347] transition-colors">
                  +39 011 9241117
                </a>
              </div>
              
              <div className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-[#FFE347] flex-shrink-0" />
                <a href="mailto:intexo@intexometalli.it" className="text-white hover:text-[#FFE347] transition-colors">
                  intexo@intexometalli.it
                </a>
              </div>
            </div>

            </div>

          {/* Right - Form */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">INVIA UNA RICHIESTA</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  placeholder="Nome *"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
              </div>
              
              <div>
                <Input
                  type="email"
                  placeholder="Email *"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
              </div>
              
              <div>
                <Input
                  type="tel"
                  placeholder="Telefono"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 rounded-lg h-12"
                />
              </div>
              
              <div>
                <Textarea
                  placeholder="Messaggio *"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 rounded-lg resize-none"
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-[#FFE347] hover:bg-[#e6cc40] text-gray-900 font-semibold rounded-full h-12 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    INVIO IN CORSO...
                  </span>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    CONFERMA
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
