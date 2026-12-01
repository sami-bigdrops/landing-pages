import { Metadata } from "next"
import Navbar from "@/sections/Navbar"
import CaliforniaPrivacyChoices from "@/components/CaliforniaPrivacyChoices"
import Footer from "@/sections/Footer"

export const metadata: Metadata = {
  title: "California Privacy Choices | Protectifii",
  description:
    "Protectifii California Privacy Choices and Privacy Policy. Learn how we collect, use, and share personal information and how to exercise your CCPA rights.",
}

export default function CaliforniaPrivacyChoicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CaliforniaPrivacyChoices />
      </main>
      <Footer />
    </div>
  )
}
