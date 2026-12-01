import type { Metadata } from "next";
import { Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

import { LanguageProvider } from "@/context/LanguageContext";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const baseUrl = "https://www.aaizafoodtrading.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "AAIZA FOOD TRADING FZCO | Global Confectionery Export House · Dubai, UAE",
  description:
    "Premier Dubai confectionery trading house delivering Halal-certified lollipops, cream biscuits, eclairs, and chocolates in 20ft & 40ft container loads worldwide.",
  alternates: {
    canonical: baseUrl,
  },
  keywords: [
    "confectionery export dubai",
    "halal candy exporter uae",
    "bulk biscuit wholesale dubai",
    "lollipop export",
    "private label confectionery",
    "AAIZA FOOD TRADING FZCO",
  ],
  authors: [{ name: "AAIZA FOOD TRADING FZCO" }],
  creator: "AAIZA FOOD TRADING FZCO",
  publisher: "AAIZA FOOD TRADING FZCO",
  openGraph: {
    title: "AAIZA FOOD TRADING FZCO | Global Confectionery Export House · Dubai, UAE",
    description:
      "Delivering certified Halal confectionery, cream biscuits, and chocolates globally from Dubai Digital Park, UAE.",
    url: baseUrl,
    siteName: "AAIZA FOOD TRADING FZCO",
    images: [
      {
        url: `${baseUrl}/aaiza-logo.jpg`,
        width: 800,
        height: 600,
        alt: "AAIZA Food Trading FZCO Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AAIZA FOOD TRADING FZCO | Global Confectionery Export House · Dubai, UAE",
    description:
      "Certified Halal confectionery and bulk FMCG trading house headquartered in Dubai, UAE.",
    images: ["/aaiza-logo.jpg"],
  },
  icons: {
    icon: "/aaiza-logo.jpg",
    shortcut: "/aaiza-logo.jpg",
    apple: "/aaiza-logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${manrope.variable} ${cormorant.variable} font-sans antialiased flex flex-col min-h-screen bg-[#FAF8F3] text-[#0F1F1B] selection:bg-[#C59B43]/25 selection:text-[#082E26]`}
      >
        <LanguageProvider>
          <Navbar />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "AAIZA FOOD TRADING FZCO",
                url: "https://www.aaizafoodtrading.com",
                logo: "https://www.aaizafoodtrading.com/aaiza-logo.jpg",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+971545897386",
                  contactType: "sales",
                  areaServed: "Worldwide",
                  availableLanguage: ["en", "pt", "es", "fr", "ar"],
                },
                sameAs: [
                  "https://www.facebook.com/aaizafoodtrading",
                  "https://twitter.com/aaizafoodtrading",
                  "https://www.instagram.com/aaizafoodtrading",
                  "https://www.linkedin.com/company/aaizafoodtrading",
                ],
              }),
            }}
          />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "AAIZA FOOD TRADING FZCO",
                image: "https://www.aaizafoodtrading.com/aaiza-logo.jpg",
                "@id": "https://www.aaizafoodtrading.com",
                url: "https://www.aaizafoodtrading.com",
                telephone: "+971545897386",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Building A1, Dubai Digital Park, Dubai Silicon Oasis",
                  addressLocality: "Dubai",
                  addressRegion: "Dubai",
                  postalCode: "00000",
                  addressCountry: "AE",
                },
                openingHoursSpecification: {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                  ],
                  opens: "09:00",
                  closes: "18:00",
                },
              }),
            }}
          />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
