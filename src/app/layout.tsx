import type { Metadata } from "next";
import { Fredoka, Lilita_One } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import SiteIntro from "@/components/SiteIntro";

import { LanguageProvider } from "@/context/LanguageContext";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lilita = Lilita_One({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const baseUrl = "https://www.aaizafoodtrading.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "AAIZA FOOD TRADING FZCO | Global Confectionery Export House · Dubai, UAE",
  description:
    "Premier Dubai confectionery trading house delivering quality-sourced lollipops, cream biscuits, cookies, eclairs, and chocolates in 20ft & 40ft container loads worldwide.",
  alternates: {
    canonical: baseUrl,
  },
  keywords: [
    "confectionery export dubai",
    "confectionery exporter uae",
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
      "Delivering quality-sourced confectionery, cream biscuits, and chocolates globally from Dubai, UAE.",
    url: baseUrl,
    siteName: "AAIZA FOOD TRADING FZCO",
    images: [
      {
        url: `${baseUrl}/aaiza-logo-v2.png`,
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
      "Global confectionery and bulk FMCG trading house headquartered in Dubai, UAE.",
    images: ["/aaiza-logo-v2.png"],
  },
  icons: {
    icon: "/aaiza-logo-v2.png",
    shortcut: "/aaiza-logo-v2.png",
    apple: "/aaiza-logo-v2.png",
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
        className={`${fredoka.variable} ${lilita.variable} font-sans antialiased flex flex-col min-h-screen bg-[#04211B] text-white selection:bg-[#FFD200] selection:text-[#04211B]`}
      >
        <LanguageProvider>
          <SiteIntro />
          <Navbar />
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                name: "AAIZA FOOD TRADING FZCO",
                url: "https://www.aaizafoodtrading.com",
                logo: "https://www.aaizafoodtrading.com/aaiza-logo-v2.png",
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
                image: "https://www.aaizafoodtrading.com/aaiza-logo-v2.png",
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
