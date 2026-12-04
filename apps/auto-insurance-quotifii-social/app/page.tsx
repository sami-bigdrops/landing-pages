import { Metadata } from "next"
import HomeContent from "@/app/_components/HomeContent"

export const metadata: Metadata = {
  title: "Compare Auto Insurance Quotes | Quotifii",
  description:
    "Get free auto insurance quotes with Quotifii. Enter your ZIP code to compare rates and find coverage options that fit your budget.",
}

export default function Page() {
  return <HomeContent />
}
