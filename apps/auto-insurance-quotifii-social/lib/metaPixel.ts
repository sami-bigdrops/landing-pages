export const META_PIXEL_ID = "2214440342763051"

export function track(
  event: string,
  params: Record<string, unknown> = {},
  opts: Record<string, unknown> = {},
) {
  if (typeof window === "undefined" || !window.fbq) return
  window.fbq("track", event, params, opts)
}

export function trackCustom(
  event: string,
  params: Record<string, unknown> = {},
) {
  if (typeof window === "undefined" || !window.fbq) return
  window.fbq("trackCustom", event, params)
}
