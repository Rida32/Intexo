"use client"

import { motion } from "framer-motion"

const terms = [
    {
        title: "1. Accettazione dei Termini",
        content: "L'accesso e l'uso di questo sito web sono soggetti ai seguenti termini e condizioni. Utilizzando il sito, l'utente accetta integralmente tali condizioni. Qualora non si accettino i presenti termini, si è invitati a non procedere con la navigazione."
    },
    {
        title: "2. Proprietà Intellettuale",
        content: "Tutti i contenuti presenti sul sito (testi, immagini, loghi, grafica, icone) sono di proprietà esclusiva di INTEXO S.r.l. o dei suoi licenziatari e sono protetti dalle leggi internazionali sul diritto d'autore. È vietata la riproduzione, distribuzione o modifica senza autorizzazione scritta."
    },
    {
        title: "3. Limitazione di Responsabilità",
        content: "INTEXO S.r.l. si impegna a fornire informazioni accurate e aggiornate, tuttavia non garantisce l'assoluta assenza di errori o omissioni. La società non sarà responsabile per eventuali danni derivanti dall'uso o dall'impossibilità di usare il sito o i suoi contenuti."
    },
    {
        title: "4. Link a Terze Parti",
        content: "Il sito potrebbe contenere link a siti web di terzi. INTEXO S.r.l. non ha alcun controllo su tali siti e non assume alcuna responsabilità per il loro contenuto o per le loro politiche sulla privacy."
    },
    {
        title: "5. Modifiche ai Termini",
        content: "INTEXO S.r.l. si riserva il diritto di modificare i presenti termini e condizioni in qualsiasi momento. Gli utenti sono invitati a consultare periodicamente questa pagina per verificare eventuali aggiornamenti."
    },
    {
        title: "6. Legge Applicabile",
        content: "I presenti termini sono regolati dalla legge italiana. Qualsiasi controversia relativa all'uso del sito sarà di competenza esclusiva del Foro di Torino."
    }
]

export function TermsAndConditions() {
    return (
        <section className="relative py-20 lg:py-28 bg-white">
            {/* Aluminum texture background */}
            <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage: 'url(/images/aluminum-texture2.png',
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
                                Legal
                            </span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight transition-all duration-300">
                            Note Legali e <br />
                            <span className="text-[#FFE347] relative inline-block">
                                Condizioni d&apos;Uso
                                <span className="absolute -bottom-2 left-0 w-full h-1 bg-[#FFE347]"></span>
                            </span>
                        </h1>
                    </motion.div>

                    <div className="prose prose-blue max-w-none text-gray-600 space-y-8">
                        {terms.map((term, index) => (
                            <motion.section
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.1 * index }}
                            >
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">{term.title}</h2>
                                <p>{term.content}</p>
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
