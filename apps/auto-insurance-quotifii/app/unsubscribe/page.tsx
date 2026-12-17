import type { Metadata } from "next"

import UnsubscribeClient from "./UnsubscribeClient"

export const metadata: Metadata = {
  title: "Unsubscribe",
  description: "Unsubscribe from Quotifii marketing emails.",
  robots: {
    index: false,
    follow: false,
  },
}

export default async function UnsubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>
}) {
  const params = await searchParams
  const rawToken = params.token
  const token = Array.isArray(rawToken) ? rawToken[0] ?? null : rawToken?.trim() || null

  return <UnsubscribeClient token={token} />
}
