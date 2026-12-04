const QUOTIFII_COOKIE_DOMAIN = ".quotifii.com"

function cookieDomainPart(): string {
  if (typeof window === "undefined") return ""
  const host = window.location.hostname
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) {
    return ""
  }
  if (host === "quotifii.com" || host.endsWith(".quotifii.com")) {
    return `;domain=${QUOTIFII_COOKIE_DOMAIN}`
  }
  return ""
}

export function setQuotifiiCookie(name: string, value: string, days = 30): void {
  if (typeof document === "undefined") return
  const expires = new Date()
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000)
  const secure = window.location.protocol === "https:" ? ";Secure" : ""
  document.cookie = `${name}=${encodeURIComponent(value)};expires=${expires.toUTCString()};path=/;SameSite=Lax${cookieDomainPart()}${secure}`
}

export function hasQuotifiiOptOut(): boolean {
  if (typeof document === "undefined") return false
  if (typeof navigator !== "undefined" && "globalPrivacyControl" in navigator) {
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl
    if (gpc) return true
  }
  return document.cookie.split(";").some((c) => c.trim() === "qf_optout=1")
}
