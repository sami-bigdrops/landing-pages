import {
  getCookie,
  QUOTIFII_EXTENDED_UTM_OPTIONS,
  type UseUtmParamsOptions,
} from "@workspace/lp-core"

const FORM_BASE_URL = "https://form.quotifii.com"

export const QUOTIFII_TRACKING_UTM_OPTIONS: UseUtmParamsOptions = {
  ...QUOTIFII_EXTENDED_UTM_OPTIONS,
  extra: [
    ...(QUOTIFII_EXTENDED_UTM_OPTIONS.extra ?? []),
    { urlParam: "_ef_transaction_id", cookieName: "subid2" },
    { urlParam: "affid", cookieName: "subid1" },
  ],
}

export function buildQuotifiiFormUrl(zip: string): string {
  const transactionId = getCookie("ef_transaction_id") || getCookie("subid2") || ""
  const utmSource = getCookie("subid1") || ""
  const utmS1 = getCookie("subid3") || ""
  const utmMedium = getCookie("utm_medium") || ""
  const utmTerm = getCookie("utm_term") || ""
  const utmCampaign = getCookie("utm_campaign") || ""

  const params = new URLSearchParams()
  params.set("tid", transactionId)
  params.set("uid", transactionId)
  params.set("sid", utmSource)
  params.set("sub1", utmS1)
  params.set("zip", zip)
  if (utmMedium) params.set("utm_medium", utmMedium)
  if (utmTerm) params.set("utm_term", utmTerm)
  if (utmCampaign) params.set("utm_campaign", utmCampaign)

  return `${FORM_BASE_URL}/?${params.toString()}`
}
