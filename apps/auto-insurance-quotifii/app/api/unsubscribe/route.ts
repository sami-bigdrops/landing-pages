import { NextRequest, NextResponse } from "next/server"

import {
  isValidEmail,
  normalizeEmail,
  submitEmailHubUnsubscribe,
} from "@/lib/emailhub"

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: unknown; token?: unknown }
    const token = String(body.token ?? "").trim()
    const email = normalizeEmail(body.email)

    if (!token) {
      return NextResponse.json(
        { success: false, error: "A valid unsubscribe token is required." },
        { status: 404 },
      )
    }

    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 },
      )
    }

    const result = await submitEmailHubUnsubscribe(token, email)

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.message, code: result.code },
        { status: result.status },
      )
    }

    return NextResponse.json({
      success: true,
      message: "You have been unsubscribed successfully.",
    })
  } catch (error) {
    console.error("[api/unsubscribe] error:", error)
    return NextResponse.json(
      { success: false, error: "Unable to process unsubscribe request." },
      { status: 500 },
    )
  }
}
