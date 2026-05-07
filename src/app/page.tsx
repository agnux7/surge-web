import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import Plans from '@/components/Plans'
import ForWho from '@/components/ForWho'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <ForWho />
        <Plans />
        <FAQ />
        <CTASection />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
