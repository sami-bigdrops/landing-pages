"use client"

import Script from "next/script"
import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { META_PIXEL_ID } from "@/lib/metaPixel"
import { hasQuotifiiOptOut } from "@/lib/quotifii-cookies"

export default function MetaPixel() {
  const pathname = usePathname()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }
    if (hasQuotifiiOptOut()) return
    window.fbq?.("track", "PageView")
  }, [pathname])

  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`
(function () {
  if (navigator.globalPrivacyControl || document.cookie.indexOf('qf_optout=1') !== -1) return;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${META_PIXEL_ID}');
  fbq('track', 'PageView');
})();
`}
    </Script>
  )
}
