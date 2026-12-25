"use client";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Globe, ShieldCheck, Factory, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="font-sans text-white relative overflow-hidden bg-[#020E0B] border-t border-[#C59B43]/30">
      {/* Top Executive Assurances Strip */}
      <div className="border-b border-white/10 py-7 px-4 sm:px-6 lg:px-12 bg-[#041814]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-[#C59B43]/15 border border-[#C59B43]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#D4A94E]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A94E] mb-0.5">
                {t("footerISO")}
              </h3>
              <p className="text-xs font-medium text-white/70">{t("footerISOList")}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-[#C59B43]/15 border border-[#C59B43]/30 flex items-center justify-center shrink-0">
              <Factory className="w-5 h-5 text-[#D4A94E]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A94E] mb-0.5">
                {t("footerBulk")}
              </h3>
              <p className="text-xs font-medium text-white/70">{t("footerBulkList")}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10">
            <div className="w-10 h-10 rounded-lg bg-[#C59B43]/15 border border-[#C59B43]/30 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-[#D4A94E]" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A94E] mb-0.5">
                {t("footerChain")}
              </h3>
              <p className="text-xs font-medium text-white/70">{t("footerChainList")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 text-center md:text-left mb-12">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-4 flex flex-col items-center md:items-start">
            <div className="mb-5 bg-[#FAF8F3] rounded-xl px-4 py-2.5 inline-block border border-[#C59B43]/35 shadow-sm">
              <Image
                src="/aaiza-logo-v2.png"
                alt="AAIZA Food Trading FZCO"
                width={200}
                height={133}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-white/65 font-medium leading-relaxed max-w-xs mb-6">
              {t("footerBrand")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFD200] text-[#04211B] font-bold text-[11px] uppercase tracking-[0.16em] hover:bg-white transition-all shadow-[0_3px_0_#000]"
            >
              <span>Request Wholesale Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Organization Links */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[#D4A94E] font-bold mb-5 text-[10px] uppercase tracking-[0.24em]">
              {t("footerOrg")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("navAbout")}
                </Link>
              </li>
              <li>
                <Link href="/export" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("navExport")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("navProducts")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("navContact")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Confectionery Lines */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-[#D4A94E] font-bold mb-5 text-[10px] uppercase tracking-[0.24em]">
              {t("footerCommodities")}
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("footerBiscuits")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("footerCandies")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("footerLollipops")}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-xs font-medium text-white/65 hover:text-[#D4A94E] transition-colors">
                  {t("footerGums")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Dubai Headquarters */}
          <div className="col-span-1 md:col-span-3 text-center md:text-left">
            <h3 className="text-[#D4A94E] font-bold mb-5 text-[10px] uppercase tracking-[0.24em]">
              {t("footerComm")}
            </h3>
            <ul className="space-y-4">
              <li className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4A94E] shrink-0 mt-0.5" />
                <span className="text-xs font-medium text-white/70 leading-relaxed">
                  AAIZA Food Trading FZCO · Dubai, UAE
                </span>
              </li>
              <li className="flex flex-col md:flex-row items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4A94E] shrink-0" />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+971545897386"
                    className="text-xs font-medium text-white/70 hover:text-white transition-colors"
                  >
                    Tel: +971 54 589 7386
                  </a>
                  <a
                    href="https://wa.me/919913392198"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#D4A94E] hover:text-white transition-colors"
                  >
                    WhatsApp: +91 99133 92198
                  </a>
                </div>
              </li>
              <li className="flex flex-col md:flex-row items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4A94E] shrink-0" />
                <a
                  href="mailto:AAIZAFOODTRADING@GMAIL.COM"
                  className="text-xs font-medium text-white/70 hover:text-white transition-colors"
                >
                  AAIZAFOODTRADING@GMAIL.COM
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[11px] text-white/45 font-medium tracking-[0.16em] uppercase">
            &copy; {new Date().getFullYear()} AAIZA Food Trading FZCO · Dubai, United Arab Emirates.
          </p>
          <p className="text-[11px] text-white/45 font-medium tracking-[0.16em] uppercase">
            Crafted by{" "}
            <a
              href="https://ajstudio.pro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A94E] underline underline-offset-4 hover:text-white transition-colors"
            >
              AJ Studio
            </a>
          </p>
        </div>
      </div>

      {/* Editorial Giant AAIZA Wordmark */}
      <div className="w-full overflow-hidden select-none pointer-events-none pb-0 -mb-4">
        <div className="text-center leading-none">
          <span
            className="font-semibold italic tracking-tight lowercase text-white/[0.05] heading-font block"
            style={{ fontSize: "clamp(5.5rem, 21vw, 19rem)", lineHeight: 0.82 }}
          >
            aaiza
          </span>
        </div>
      </div>
    </footer>
  );
}
