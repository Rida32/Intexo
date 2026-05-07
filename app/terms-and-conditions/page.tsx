import { Header } from "@/components/intexo/header"
import { TermsAndConditions as TermsContent } from "@/components/intexo/terms-and-conditions"
import { Footer } from "@/components/intexo/footer"

export const metadata = {
    title: 'Note Legali e Condizioni | Intexo',
    description: 'Note legali e condizioni d\'uso di Intexo S.r.l.',
}

export default function TermsAndConditions() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <TermsContent />
            </main>
            <Footer />
        </>
    )
}
