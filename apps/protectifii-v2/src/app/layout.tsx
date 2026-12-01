import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import TrackingHandler from "@/components/TrackingHandler";
import "./globals.css";

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
  weight: ['400', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: "Auto Insurance Quotes Free and Fast | Protectifii",
  description: "Get free and fast auto insurance quotes from top insurance companies in USA. Compare prices and save money on your auto insurance.",
  keywords: "auto insurance, car insurance, insurance quotes, USA, fast quotes, compare insurance",
  authors: [{ name: "Protectifii" }],
  robots: "index, follow",
  openGraph: {
    title: "Auto Insurance Quotes Free and Fast | Protectifii",
    description: "Get free and fast auto insurance quotes from top insurance companies in USA. Compare prices and save money on your auto insurance.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' }
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isMaintenanceMode = false;

  return (
    <html lang="en" className="h-full">
      <head>
        <meta
          name="arohaa-verify"
          content="oHhn_-Ss9gDauSdM40Z69bWvjJ33E6GS"
        />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "!function(w){if(w.arohaa)return;var a=function(){(a.q=a.q||[]).push(arguments)};a.q=[];a.l=Date.now();w.arohaa=a}(window);",
          }}
        />
        <script
          id="arohaa-sdk"
          src="https://cdn.arohaa.net/sdk.js"
          async
          data-wid="04df190a-fd9f-43bf-8fdd-af6487a465a8"
          data-api="https://api.arohaa.net"
          data-lp-id="lp_-h8yJ9SyKHxvhJVb"
          data-page="get.protectifii.com"
          data-formtype="zip"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//autoquotes.protectifii.com" />
        <link rel="dns-prefetch" href="//vercel-analytics.com" />
        <link rel="dns-prefetch" href="//vitals.vercel-insights.com" />
        <link rel="preload" href="/landing-illustration.svg" as="image" type="image/svg+xml" />
        <link rel="preload" href="/logo.svg" as="image" type="image/svg+xml" />
      </head>
      <body
        className={`${mulish.variable} antialiased h-full`}
        suppressHydrationWarning={true}
      >
        <TrackingHandler />
        {isMaintenanceMode ? (
          <div className="min-h-screen w-full flex items-center justify-center px-6 text-center">
            <div>
              <h1 className="text-4xl font-bold">Under Maintenance</h1>
              <p className="mt-4 text-base opacity-80">
                We are currently performing scheduled maintenance. Please check back soon.
              </p>
            </div>
          </div>
        ) : (
          children
        )}
        <Analytics />
        <SpeedInsights 
          sampleRate={1}
        />
      </body>
    </html>
  );
}
