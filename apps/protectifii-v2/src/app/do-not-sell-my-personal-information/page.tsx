import { Metadata } from "next"
import Navbar from "@/sections/Navbar"
import DoNotSellContent from "@/components/DoNotSellContent"
import Footer from "@/sections/Footer"

export const metadata: Metadata = {
  title: "Do Not Sell My Personal Information | Protectifii",
  description:
    "California privacy rights request form. Access, delete, or opt out of the sale of your personal information with Protectifii.",
}

export default function DoNotSellPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <DoNotSellContent />
      </main>
      <Footer />
    </div>
  )
}
