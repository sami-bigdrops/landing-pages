import { Metadata } from 'next'
import Navbar from '@/sections/Navbar'
import PrivacyPolicy from '@/components/PrivacyPolicy'
import Footer from '@/sections/Footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | Protectifii',
  description:
    'Protectifii privacy policy. Learn how we collect, use, and protect your personal information.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <PrivacyPolicy />
      </main>
      <Footer />
    </div>
  )
}
