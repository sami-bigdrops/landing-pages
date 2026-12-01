import { Metadata } from "next"
import Navbar from "@/sections/Navbar"
import CookiesAndOtherTechnology from "@/components/CookiesAndOtherTechnology"
import Footer from "@/sections/Footer"

export const metadata: Metadata = {
  title: "Cookies and Other Technology | Protectifii",
  description:
    "Protectifii Cookies and Other Technology policy. Learn how we use cookies, tracking technologies, and your privacy choices.",
}

export default function CookiesAndOtherTechnologyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <CookiesAndOtherTechnology />
      </main>
      <Footer />
    </div>
  )
}
