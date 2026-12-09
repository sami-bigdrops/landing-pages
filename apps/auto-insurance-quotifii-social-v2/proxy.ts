import { NextRequest, NextResponse } from "next/server"
import { getUtmBlockRedirect } from "@workspace/lp-core/middleware"

import { collectTrackingParams } from "@/lib/collect-tracking-params"

const COOKIE_MAX_AGE = 60 * 60 * 24 * 90
const utmBlockConfig = {
  wid: process.env.AROHAA_LANDING_PAGE_ID ?? process.env.NEXT_PUBLIC_AROHAA_WID ?? "",
  apiBase:
    process.env.AROHAA_INGEST_API_BASE ??
    process.env.NEXT_PUBLIC_AROHAA_INGEST_API_BASE ??
    "https://api.arohaa.net",
  deniedPath: process.env.AROHAA_UTM_DENIED_PATH ?? "/access-denied",
}

export async function proxy(request: NextRequest) {
  const deniedPath = utmBlockConfig.deniedPath ?? "/access-denied"
  const { pathname } = request.nextUrl

  const utmRedirect = await getUtmBlockRedirect(request, utmBlockConfig)
  if (utmRedirect) return utmRedirect

  if (pathname === deniedPath || pathname.includes(".")) {
    return NextResponse.next()
  }

  const response = NextResponse.next()
  if (request.method !== "GET") return response

  const utmMap = collectTrackingParams(request)
  for (const [key, value] of utmMap) {
    response.cookies.set(key, value, {
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: COOKIE_MAX_AGE,
    })
  }

  return response
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|access-denied|.*\\..*).*)"],
}
