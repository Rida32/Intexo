import { Header } from "@/components/intexo/header"
import { Hero } from "@/components/intexo/hero"
import { About } from "@/components/intexo/about"
import { Materials } from "@/components/intexo/materials"
import { Plants } from "@/components/intexo/plants"
import { Process } from "@/components/intexo/process"
import { Services } from "@/components/intexo/services"
import { Recycling } from "@/components/intexo/recycling"
import { Demolitions } from "@/components/intexo/demolitions"
import { Certifications } from "@/components/intexo/certifications"
import { Contact } from "@/components/intexo/contact"
import { Footer } from "@/components/intexo/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Materials />
        <Plants />
        <Process />
        <Services />
        <Recycling />
        <Demolitions />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
