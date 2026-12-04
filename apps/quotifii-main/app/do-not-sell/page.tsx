import { Metadata } from "next"
import Navbar from "@/app/_components/Navbar"
import Footer from "@/app/_components/Footer"
import DoNotSellContent from "@/app/_components/DoNotSellContent"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "Do Not Sell or Share My Personal Information",
  description:
    "Opt out of the sale or sharing of your personal information on Quotifii sites.",
  path: "/do-not-sell",
})

export default function DoNotSellPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <DoNotSellContent />
      <Footer />
    </div>
  )
}
