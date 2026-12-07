"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const STORAGE_KEY = "insurlii:mock-website-ack"

export default function MockWebsiteDialog() {
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      setOpen(sessionStorage.getItem(STORAGE_KEY) !== "1")
    } catch {
      setOpen(true)
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready || !open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [ready, open])

  const handleContinue = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1")
    } catch {
      // ignore storage failures
    }
    setOpen(false)
  }

  if (!ready || !open) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-website-title"
      aria-describedby="mock-website-desc"
    >
      <div
        className="absolute inset-0 bg-[#051850]/70 backdrop-blur-[10px]"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-[10px] bg-white shadow-[0_0_4px_0_rgba(0,0,0,0.25)]">
        <div className="bg-[#1D4ED8] px-6 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
          <div className="mb-5 flex justify-center sm:mb-6">
            <Image
              src="/footer-logo.svg"
              alt="Insurlii"
              width={140}
              height={40}
              className="h-8 w-auto object-contain sm:h-9"
              priority
            />
          </div>
          <h2
            id="mock-website-title"
            className="text-center font-sans text-[1.5rem] font-extrabold leading-[1.4] text-white sm:text-[1.75rem]"
          >
            Mock Website
          </h2>
          <p
            id="mock-website-desc"
            className="mt-2.5 text-center font-sans text-sm font-normal leading-[1.6] text-white/90 sm:text-base"
          >
            This site is for demonstration purposes only. Content, quotes, and
            interactions shown here are not real offers.
          </p>
        </div>

        <div className="flex flex-col gap-4 bg-white px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-start justify-center gap-2">
            <Image
              src="/shield.svg"
              alt=""
              width={20}
              height={20}
              className="mt-0.5 h-5 w-5 shrink-0 object-contain"
            />
            <p className="font-sans text-[0.85rem] font-medium leading-[1.5] text-[#374151]">
              Demo experience only. No real quotes or coverage.
            </p>
          </div>

          <button
            type="button"
            onClick={handleContinue}
            className="flex h-14 w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#FF5715] px-8 text-[0.9rem] font-medium font-sans text-white shadow-[0_0_4px_0_rgba(0,0,0,0.25)] transition-all duration-300 hover:bg-[#E64E12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5715]/35 focus-visible:ring-offset-2"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
