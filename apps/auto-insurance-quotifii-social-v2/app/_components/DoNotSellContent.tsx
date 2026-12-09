"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { setQuotifiiCookie } from "@/lib/quotifii-cookies"

export default function DoNotSellContent() {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setQuotifiiCookie("qf_optout", "1", 365 * 2)
    setSaved(true)
  }, [])

  return (
    <section className="flex-1 px-5 py-10 md:px-8 lg:px-10 xl:px-16 bg-white">
      <div className="max-w-3xl mx-auto space-y-5 text-sm sm:text-base leading-relaxed text-[#1e1e1e]">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#003599]">
          Do Not Sell or Share My Personal Information
        </h1>
        <p>
          We have recorded your preference not to have your personal information
          sold or shared for targeted advertising purposes.
        </p>
        {saved && (
          <p className="rounded-md bg-[#EBF4FF] border border-[#003599]/20 px-4 py-3 text-[#003599] font-medium">
            Your opt-out preference has been saved for Quotifii sites.
          </p>
        )}
        <p>
          Meta Pixel and related advertising tags will not load while this
          preference is active. You can learn more in our{" "}
          <Link href="/privacy-policy" className="text-[#003599] underline">
            Privacy Policy
          </Link>
          .
        </p>
        <p>
          Questions? Email{" "}
          <a
            href="mailto:contact@quotifii.com"
            className="text-[#003599] underline"
          >
            contact@quotifii.com
          </a>
          .
        </p>
      </div>
    </section>
  )
}
