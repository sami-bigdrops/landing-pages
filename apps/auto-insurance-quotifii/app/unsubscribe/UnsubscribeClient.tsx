"use client"

import { FormEvent, useState } from "react"
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react"

import Footer from "@/app/_components/Footer"
import Navbar from "@/app/_components/Navbar"

type Status = "form" | "success" | "invalid" | "expired" | "error"

interface UnsubscribeClientProps {
  token: string | null
}

export default function UnsubscribeClient({ token }: UnsubscribeClientProps) {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<Status>(token ? "form" : "invalid")
  const [message, setMessage] = useState(
    token ? "" : "This unsubscribe page is only available from a link in your email.",
  )

  const validateEmail = (value: string): string => {
    const trimmed = value.trim()
    if (!trimmed) return "Email address is required"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address"
    }
    return ""
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token) {
      setStatus("invalid")
      setMessage("This unsubscribe page is only available from a link in your email.")
      return
    }

    const validationError = validateEmail(email)
    if (validationError) {
      setError(validationError)
      return
    }

    setIsSubmitting(true)
    setError("")

    try {
      const response = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), token }),
      })
      const result = (await response.json()) as {
        success?: boolean
        error?: string
        code?: string
        message?: string
      }

      if (response.ok && result.success) {
        setStatus("success")
        setMessage(result.message || "You have been unsubscribed successfully.")
        return
      }

      if (response.status === 404 || result.code === "invalid_token") {
        setStatus("invalid")
        setMessage(result.error || "This unsubscribe link is invalid.")
        return
      }

      if (response.status === 410 || result.code === "expired_token") {
        setStatus("expired")
        setMessage(result.error || "This unsubscribe link has expired.")
        return
      }

      setStatus("error")
      setMessage(result.error || "Unable to unsubscribe right now. Please try again.")
    } catch {
      setStatus("error")
      setMessage("Network error. Please check your connection and try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-8">
          {status === "form" && (
            <>
              <div className="text-center mb-6">
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-[#E8EEF9] flex items-center justify-center">
                  <Mail className="w-6 h-6 text-[#003599]" />
                </div>
                <h1 className="text-2xl font-bold text-[#003599]">Unsubscribe</h1>
                <p className="mt-2 text-sm text-gray-600">
                  Enter the email address this message was sent to. We will remove it from
                  future marketing emails.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="unsubscribe-email"
                    className="block text-sm font-semibold text-gray-700 mb-1"
                  >
                    Email address
                  </label>
                  <input
                    id="unsubscribe-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (error) setError("")
                    }}
                    className={`w-full px-3 py-2.5 rounded-lg text-sm text-gray-900 placeholder-gray-500 transition-all duration-200 ${
                      error
                        ? "border-2 border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        : "border border-gray-300 focus:ring-2 focus:ring-[#003599] focus:border-transparent"
                    }`}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                  />
                  {error && (
                    <div className="flex items-center gap-1 mt-1 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#003599] hover:bg-[#002b7a] disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-lg disabled:cursor-not-allowed text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Unsubscribing...
                    </>
                  ) : (
                    "Unsubscribe"
                  )}
                </button>
              </form>
            </>
          )}

          {status === "success" && (
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-[#003599]">You are unsubscribed</h1>
              <p className="text-sm text-gray-600">{message}</p>
            </div>
          )}

          {(status === "invalid" || status === "expired" || status === "error") && (
            <div className="text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-rose-600" />
              </div>
              <h1 className="text-2xl font-bold text-[#003599]">
                {status === "expired" ? "Link expired" : status === "invalid" ? "Invalid link" : "Something went wrong"}
              </h1>
              <p className="text-sm text-gray-600">{message}</p>
              {status === "error" && token && (
                <button
                  type="button"
                  onClick={() => {
                    setStatus("form")
                    setMessage("")
                  }}
                  className="mt-2 text-sm font-semibold text-[#003599] underline hover:text-[#002b7a]"
                >
                  Try again
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  )
}
