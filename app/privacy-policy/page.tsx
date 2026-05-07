import { Header } from "@/components/intexo/header"
import { PrivacyPolicy as PrivacyPolicyContent } from "@/components/intexo/privacy-policy"
import { Footer } from "@/components/intexo/footer"

export const metadata = {
    title: 'Privacy Policy | Intexo',
    description: 'Informativa sulla privacy di Intexo S.r.l.',
}

export default function PrivacyPolicy() {
    return (
        <>
            <Header />
            <main className="pt-20">
                <PrivacyPolicyContent />
            </main>
            <Footer />
        </>
    )
}
