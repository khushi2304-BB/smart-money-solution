import { useEffect } from 'react'
import Hero from '../components/home/Hero.jsx'
import LoanProducts from '../components/home/LoanProducts.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import EmiCalculator from '../components/home/EmiCalculator.jsx'
import ContactForm from '../components/home/ContactForm.jsx'
import Documents from '../components/home/Documents.jsx'

export default function Home() {
  useEffect(() => {
    document.title = 'Smart Money Solution | Loans from 300+ Banks & NBFCs'
  }, [])

  return (
    <>
      <Hero />
      <LoanProducts />
      <HowItWorks />
      <section id="calc">
        <div className="wrap split">
          <EmiCalculator />
          <ContactForm />
        </div>
      </section>
      <Documents />
    </>
  )
}
