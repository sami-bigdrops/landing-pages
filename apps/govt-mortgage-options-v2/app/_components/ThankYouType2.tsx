"use client"

import React, { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { ZipCodeInput } from "@workspace/ui/components/zip-code-input"
import type { ThankYouType2Content } from "@/lib/constant"
import { AROHAA_SUBMITTED_KEY, trackArohaa } from "@/lib/arohaa"

export interface ThankYouType2Props {
  content: ThankYouType2Content
  redirectPath?: string
  loadingFallback?: React.ReactNode
}

interface QuotifiiOfferConfig {
  id: "auto" | "home"
  badge: string
  title: string
  statement: string
  ctaLabel: string
  baseUrl: string
}

const QUOTIFII_OFFERS: QuotifiiOfferConfig[] = [
  {
    id: "auto",
    badge: "Auto Insurance",
    title: "Auto Insurance Quotifii",
    statement:
      "Compare top auto carriers side by side and see how much you could save on your monthly car insurance rate in minutes.",
    ctaLabel: "Compare Auto Rates",
    baseUrl: "https://auto-quote.quotifii.com",
  },
  {
    id: "home",
    badge: "Home Insurance",
    title: "Home Insurance Quotifii",
    statement:
      "Protect your home with personalized homeowners coverage options and lock in competitive rates from trusted carriers.",
    ctaLabel: "Compare Home Rates",
    baseUrl: "https://home.quotifii.com",
  },
]

function getCookie(name: string): string {
  if (typeof document === "undefined") return ""
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return decodeURIComponent(parts.pop()?.split(";").shift()?.trim() ?? "")
  return ""
}

export function ThankYouType2({
  content,
  redirectPath = "/",
  loadingFallback,
}: ThankYouType2Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isNotQualified, setIsNotQualified] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [tracking, setTracking] = useState({
    affId: "",
    utmSource: "",
    utmS1: "",
  })
  const [zips, setZips] = useState({ auto: "", home: "" })
  const [redirectingId, setRedirectingId] = useState<"auto" | "home" | null>(null)
  const accessCheckStartedRef = useRef(false)

  useEffect(() => {
    if (!isAuthorized) return
    const utmSource =
      searchParams.get("utm_source") ||
      getCookie("subid1") ||
      getCookie("utm_source") ||
      ""
    const affId =
      searchParams.get("aff_id") ||
      searchParams.get("affid") ||
      searchParams.get("utm_id") ||
      getCookie("subid2") ||
      getCookie("utm_id") ||
      ""
    const utmS1 =
      searchParams.get("utm_s1") ||
      searchParams.get("sub1") ||
      getCookie("subid3") ||
      getCookie("utm_s1") ||
      ""

    setTracking({ affId, utmSource, utmS1 })

    const savedZip = getCookie("zipCode").replace(/\D/g, "").slice(0, 5)
    if (/^\d{5}$/.test(savedZip)) {
      setZips({ auto: savedZip, home: savedZip })
    }
  }, [isAuthorized, searchParams])

  useEffect(() => {
    if (accessCheckStartedRef.current) return
    accessCheckStartedRef.current = true

    const emailFromUrl = searchParams.get("email")
    if (emailFromUrl) {
      setIsAuthorized(true)
      setIsNotQualified(searchParams.get("qualified") === "false")
      try {
        if (sessionStorage.getItem(AROHAA_SUBMITTED_KEY) === "1") {
          trackArohaa("form_success")
          sessionStorage.removeItem(AROHAA_SUBMITTED_KEY)
        }
      } catch {
        trackArohaa("form_success")
      }
      setTimeout(() => {
        if (typeof window !== "undefined") {
          const cleanUrl =
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname
          window.history.replaceState({}, document.title, cleanUrl)
        }
      }, 100)
    } else {
      router.replace(redirectPath)
    }
    setIsLoading(false)
  }, [searchParams, router, redirectPath])

  const handleOfferSubmit = (
    e: React.FormEvent,
    offer: QuotifiiOfferConfig
  ) => {
    e.preventDefault()
    const trimmed = zips[offer.id].replace(/\D/g, "").slice(0, 5)
    if (!/^\d{5}$/.test(trimmed)) {
      alert("Please enter a valid 5-digit ZIP code")
      return
    }

    const tidValue = tracking.affId
      ? `GMO_TY_PAGE_${tracking.affId}`
      : "GMO_TY_PAGE"
    const sidValue = tracking.utmSource
      ? `GMO_TY_PAGE_${tracking.utmSource}`
      : "GMO_TY_PAGE"

    const params = new URLSearchParams()
    params.set("tid", tidValue)
    params.set("uid", tidValue)
    params.set("sid", sidValue)
    params.set("sub1", tracking.utmS1)
    params.set("zip", trimmed)

    setRedirectingId(offer.id)
    window.location.href = `${offer.baseUrl}/?${params.toString()}`
  }

  if (isLoading) {
    if (loadingFallback) return <>{loadingFallback}</>
    return (
      <main className="flex min-h-[50vh] items-center justify-center bg-white px-6 py-20">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-gray-200 border-t-sky-600" />
      </main>
    )
  }

  if (!isAuthorized) return null

  const showNotQualified =
    isNotQualified && (content.notQualifiedTitle ?? content.notQualifiedMessage)

  return (
    <main className="min-h-screen bg-white">
      <section className="px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-5xl text-center">
          {showNotQualified ? (
            <>
              <h1 className="text-3xl font-bold tracking-tight text-[#249E45] sm:text-4xl lg:text-5xl">
                {content.notQualifiedTitle ??
                  "We're Unable to Assist at This Time"}
              </h1>
              <p className="mt-6 text-base font-medium leading-relaxed text-gray-600 sm:text-lg max-w-[690px] mx-auto">
                {content.notQualifiedMessage ??
                  "Thank you for your interest. Unfortunately, we're not able to process your request at this time. Please check back later."}
              </p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-bold tracking-tight text-[#249E45] sm:text-4xl lg:text-5xl">
                {content.title}
              </h1>

              {content.subheading ? (
                <h2 className="mt-4 text-xl font-semibold text-gray-800 sm:text-2xl">
                  {content.subheading}
                </h2>
              ) : null}

              {content.partnerLogo?.src ? (
                <div className="mt-8 flex justify-center">
                  <Image
                    src={content.partnerLogo.src}
                    alt={content.partnerLogo.alt}
                    width={280}
                    height={120}
                    className="h-auto w-full max-w-[280px] object-contain"
                  />
                </div>
              ) : null}

              <p className="mt-6 text-base font-medium leading-relaxed text-gray-600 sm:text-lg max-w-[690px] mx-auto">
                {content.confirmationMessage}
              </p>
            </>
          )}
        </div>
      </section>

      <section className="border-t border-gray-200 bg-[#F5F9FF] px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[#0A2540] sm:text-3xl">
              While You Wait, Unlock More Ways to Save
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
              Enter your ZIP code below to compare personalized Auto and Home Insurance quotes through Quotifii.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {QUOTIFII_OFFERS.map((offer) => {
              const zipValue = zips[offer.id]
              const zipValid = /^\d{5}$/.test(
                zipValue.replace(/\D/g, "").slice(0, 5)
              )
              const isBusy = redirectingId === offer.id

              return (
                <div
                  key={offer.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#003599]/15 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center bg-[#003599] px-6 py-4 sm:px-7">
                      <Image
                        src="/quotifii-logo.svg"
                        alt="Quotifii"
                        width={126}
                        height={39}
                        className="h-8 w-auto object-contain"
                      />
                    </div>

                    <div className="px-6 pt-5 sm:px-7">
                      <h3 className="text-xl font-bold text-[#0A2540]">
                        {offer.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        {offer.statement}
                      </p>
                    </div>
                  </div>

                  <form
                    onSubmit={(e) => handleOfferSubmit(e, offer)}
                    className="mt-6 space-y-3 px-6 pb-6 sm:px-7 sm:pb-7"
                  >
                    <label
                      htmlFor={`quotifii-${offer.id}-zip`}
                      className="block text-xs font-semibold uppercase tracking-wide text-gray-700"
                    >
                      Enter Your ZIP Code
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="relative flex-1">
                        <div className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2">
                          <Image
                            src="/location.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="h-4 w-4"
                          />
                        </div>
                        <ZipCodeInput
                          id={`quotifii-${offer.id}-zip`}
                          value={zipValue}
                          onChange={(value) =>
                            setZips((prev) => ({ ...prev, [offer.id]: value }))
                          }
                          placeholder="90001"
                          inputClassName="h-12 w-full rounded-[10px] border border-[#003599]/30 bg-white pl-9 pr-3 text-base font-normal text-gray-900 shadow-xs placeholder:text-gray-400 focus-visible:ring-0 focus-visible:ring-offset-0"
                          containerClassName="w-full"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={isBusy || !zipValid}
                        className="inline-flex h-12 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-[#F16601] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#d95b00] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {isBusy ? (
                          "Redirecting..."
                        ) : (
                          <>
                            {offer.ctaLabel}
                            <ArrowRight className="ml-1.5 h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
