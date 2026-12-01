import { Metadata } from 'next'
import Navbar from '@/sections/Navbar'
import TermsAndConditions from '@/components/TermsAndConditions'
import Footer from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Terms of Use | Protectifii',
  description:
    'Protectifii terms of use and conditions. Please read these terms before using our services.',
}

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <TermsAndConditions />
      </main>
      <Footer />
    </div>
  )
}
