import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource/dm-serif-display/400.css";
import "@fontsource/dm-serif-display/400-italic.css";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { JsonLd, MotionRoot } from "@/components/ui";
import { SITE, localBusinessJsonLd } from "@/lib/site";

const defaultTitle = "Happy Cleaning Service | Commercial & Residential Cleaning in Greater Los Angeles";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: defaultTitle,
    template: "%s | Happy Cleaning Service",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
    url: "/",
    title: defaultTitle,
    description: SITE.description,
    images: [{ url: "/images/stock/hero-lobby.jpg", alt: "Bright commercial lobby with glass walls" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F47C36",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionRoot>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
          >
            Skip to content
          </a>
          <JsonLd data={localBusinessJsonLd()} />
          <SiteHeader />
          {children}
          <SiteFooter />
        </MotionRoot>
      </body>
    </html>
  );
}
