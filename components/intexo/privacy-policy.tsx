"use client"

import { motion } from "framer-motion"

const sections = [
    {
        title: "1. Titolare del Trattamento",
        content: "Il titolare del trattamento dei dati è INTEXO S.r.l., con sede legale in Via C. Colombo 7, 10070, Robassomero (TO), P.IVA IT10194360011."
    },
    {
        title: "2. Tipologia di Dati Raccolti",
        content: "Fra i Dati Personali raccolti da questo Sito Web, in modo autonomo o tramite terze parti, ci sono: Cookie; Dati di utilizzo; Nome; Cognome; Numero di Telefono; Email."
    },
    {
        title: "3. Modalità e Luogo del Trattamento",
        content: "Il Titolare adotta le opportune misure di sicurezza volte ad impedire l'accesso, la divulgazione, la modifica o la distruzione non autorizzate dei Dati Personali. Il trattamento viene effettuato mediante strumenti informatici e/o telematici, con modalità organizzative e con logiche strettamente correlate alle finalità indicate."
    },
    {
        title: "4. Finalità del Trattamento",
        content: "I Dati dell'Utente sono raccolti per consentire al Titolare di fornire i propri Servizi, così come per le seguenti finalità: Statistica, Contattare l'Utente e Visualizzazione di contenuti da piattaforme esterne."
    },
    {
        title: "5. Diritti dell'Utente",
        content: "Gli Utenti possono esercitare determinati diritti con riferimento ai Dati trattati dal Titolare. In particolare, l'Utente ha il diritto di: revocare il consenso in ogni momento, opporsi al trattamento dei propri Dati, accedere ai propri Dati, verificare e chiedere la rettificazione, ottenere la limitazione del trattamento, ottenere la cancellazione o rimozione dei propri Dati Personali."
    },
    {
        title: "6. Ulteriori Informazioni",
        content: "Per ogni ulteriore informazione o richiesta riguardo al trattamento dei vostri dati personali, potete contattarci all'indirizzo email dedicato o tramite i contatti presenti nella sezione apposita del sito."
    }
]

export function PrivacyPolicy() {
    return (
        <section className="relative py-20 lg:py-28 bg-white">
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
                <div className="max-w-3xl">
                    {/* Header Animation */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mb-12"
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full border border-[#ffe866] bg-[#FFE347] mb-6">
                            <span className="text-gray-900 text-xs font-semibold tracking-wider uppercase">
                                Privacy
                            </span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight transition-all duration-300">
                            Informativa sulla <br />
                            <span className="text-[#FFE347] relative inline-block">
                                Privacy Policy
                                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
                            </span>
                        </h1>
                    </motion.div>

                    <div className="prose prose-blue max-w-none text-gray-600 space-y-8">
                        {sections.map((section, index) => (
                            <motion.section
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 * index }}
                            >
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                                <p>{section.content}</p>
                            </motion.section>
                        ))}

                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                        >
                            <p className="text-sm text-gray-400 pt-8 border-t border-gray-100">
                                Ultimo aggiornamento: 23 Aprile 2026
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
