import { NextRequest, NextResponse } from "next/server"
import { FORM_TCPA_TEXT } from "@/lib/constant"

type RefinanceSubmitBody = {
  PRODUCT?: string
  PROP_ZIP?: string
  PROP_DESC?: string
  PROP_PURP?: string
  CRED_GRADE?: string
  loanpurpose?: string
  ANNUAL_INCOME?: number
  EST_VAL?: number
  BAL_ONE?: number
  MTG_ONE_INT?: number
  MTG_TWO?: string
  EMPLOYMENT_STATUS?: string
  BAL_TWO?: number
  MTG_TWO_INT?: number
  ADD_CASH?: number
  LOAN_TYPE?: string
  FHA_STATUS?: string
  VA_STATUS?: string
  FHA_BANK_FORECLOSURE?: string
  ANNUAL_VERIFIABLE_INCOME?: string
  NUM_MORTGAGE_LATES?: string
  DOB?: string
  EMAIL?: string
  FNAME?: string
  LNAME?: string
  ADDRESS?: string
  CITY?: string
  STATE?: string
  ZIP?: string
  PRI_PHON?: string
  trustedformCertUrl?: string
  jornayaLeadId?: string
}

function normalizePhone(value: unknown): string {
  return String(value ?? "").replace(/\D/g, "")
}

/** Lead Prosper CRED_GRADE allowed values: Excellent | Good | Fair (never Poor / never score bands). */
function mapCredGradeForLeadProsper(raw: unknown): string {
  const value = String(raw ?? "").trim()
  if (!value) return ""

  // Already a category (with or without score suffix)
  const categoryMatch = value.match(/^(Excellent|Good|Fair|Poor)/i)
  if (categoryMatch) {
    const cat = categoryMatch[1]![0]!.toUpperCase() + categoryMatch[1]!.slice(1).toLowerCase()
    return cat === "Poor" ? "Fair" : cat
  }

  // UI score-band values
  if (["780+", "760-779", "740-759", "720-739"].includes(value)) return "Excellent"
  if (["700-719", "680-699"].includes(value)) return "Good"
  if (["660-679", "640-659", "620-639", "580-619"].includes(value)) return "Fair"

  return "Fair"
}

/** LTV (%) = (loan amount / property value) × 100 */
function calculateLtv(loanAmount: number, propertyValue: number): number {
  if (!Number.isFinite(loanAmount) || !Number.isFinite(propertyValue) || propertyValue <= 0) {
    return 0
  }
  const raw = (Math.max(0, loanAmount) / propertyValue) * 100
  return Math.round(raw * 100) / 100
}

function buildLeadPayload(body: RefinanceSubmitBody, ip: string, request: NextRequest) {
  const subid1 = request.cookies.get("subid1")?.value ?? ""
  const subid2 = request.cookies.get("subid2")?.value ?? ""

  const propZip = String(body.PROP_ZIP ?? "").trim()
  const zip = String(body.ZIP ?? propZip).trim()
  const propertyValue = Number(body.EST_VAL ?? 0)
  const mortgageBalance = Number(body.BAL_ONE ?? 0)
  const addCash = Number(body.ADD_CASH ?? 0)
  const loanAmount = mortgageBalance + Math.max(0, addCash)
  const ltv = calculateLtv(loanAmount, propertyValue)

  return {
    lp_campaign_id: process.env.LEADPROSPER_CAMPAIGN_ID,
    lp_supplier_id: process.env.LEADPROSPER_SUPPLIER_ID,
    lp_key: process.env.LEADPROSPER_API_KEY,
    lp_action: "",
    lp_subid1: subid1,
    lp_subid2: subid2,

    first_name: String(body.FNAME ?? "").trim(),
    last_name: String(body.LNAME ?? "").trim(),
    email: String(body.EMAIL ?? "").trim(),
    phone: normalizePhone(body.PRI_PHON),
    address: String(body.ADDRESS ?? "").trim(),
    city: String(body.CITY ?? "").trim(),
    state: String(body.STATE ?? "").trim(),
    zip_code: zip ? Number(zip) || zip : "",

    ip_address: ip,
    user_agent: request.headers.get("user-agent") ?? "",
    landing_page_url: request.headers.get("referer") ?? "",
    trustedform_cert_url: String(body.trustedformCertUrl ?? "").trim(),
    jornaya_leadid: String(body.jornayaLeadId ?? "").trim(),
    tcpa_text: FORM_TCPA_TEXT,

    ltv,
    balance: mortgageBalance,
    loanamount: loanAmount,
    CRED_GRADE: mapCredGradeForLeadProsper(body.CRED_GRADE),
    loanpurpose: String(body.loanpurpose ?? "").trim(),
    PropertyValue: String(propertyValue),
    PropertyType: String(body.PROP_DESC ?? "").trim(),
    PropertyUse: String(body.PROP_PURP ?? "").trim(),
    income: String(body.ANNUAL_INCOME ?? ""),
    VA_STATUS: String(body.VA_STATUS ?? "NO").trim() || "NO",
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RefinanceSubmitBody

    const forwarded = request.headers.get("x-forwarded-for")
    const ip = forwarded
      ? forwarded.split(",")[0]!.trim()
      : (request.headers.get("x-real-ip") ?? "unknown")

    const email = String(body.EMAIL ?? "").trim()
    const phone = normalizePhone(body.PRI_PHON)

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 })
    }
    if (phone.length !== 10) {
      return NextResponse.json({ error: "Valid phone number is required." }, { status: 400 })
    }

    const hasLeadProsper =
      process.env.LEADPROSPER_CAMPAIGN_ID &&
      process.env.LEADPROSPER_SUPPLIER_ID &&
      process.env.LEADPROSPER_API_KEY &&
      process.env.LEADPROSPER_API_URL

    if (hasLeadProsper) {
      const lpPayload = buildLeadPayload(body, ip, request)
      const lpLog = { ...lpPayload, lp_key: lpPayload.lp_key ? "[REDACTED]" : "" }
      console.log("[submit-refinance] LeadProsper payload:", JSON.stringify(lpLog, null, 2))

      const apiResponse = await fetch(process.env.LEADPROSPER_API_URL!, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(lpPayload),
      })

      const rawText = await apiResponse.text()
      console.log("[submit-refinance] LeadProsper raw response:", rawText)

      let result: { status?: string } = {}
      try {
        result = JSON.parse(rawText) as { status?: string }
      } catch {
        result = { status: "ACCEPTED" }
      }

      const acceptedStatuses = ["ACCEPTED", "DUPLICATED", "ERROR"]
      if (!result.status || !acceptedStatuses.includes(result.status)) {
        return NextResponse.json(
          {
            success: true,
            message: "Lead not accepted by partner",
            redirectUrl: `/thankyou?email=${encodeURIComponent(email)}&qualified=false`,
          },
          { status: 200 },
        )
      }
    }

    const accessToken = crypto.randomUUID()
    const expiresAt = Date.now() + 10 * 60 * 1000

    const successResponse = NextResponse.json(
      {
        success: true,
        message: "Form submitted successfully",
        redirectUrl: `/thankyou?email=${encodeURIComponent(email)}`,
        accessToken,
        expiresAt,
      },
      { status: 200 },
    )

    successResponse.cookies.set("thankyou_access", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 10 * 60,
    })

    return successResponse
  } catch (err) {
    console.error("[submit-refinance] error:", err)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
