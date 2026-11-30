"use client";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Globe, ShieldCheck, Factory, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { usePathname } from "next/navigation";

export default function Footer() {
  const { t } = useLanguage();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="font-sans text-white relative overflow-hidden bg-[#093A31]">
      {/* Top Trust Pills Strip */}
      <div className="border-b border-white/10 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/8 border border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#D4A94E]/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#D4A94E]" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D4A94E] mb-0.5">{t("footerISO")}</h3>
              <p className="text-xs font-bold text-white/60">{t("footerISOList")}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/8 border border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#D4A94E]/20 flex items-center justify-center shrink-0">
              <Factory className="w-5 h-5 text-[#D4A94E]" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D4A94E] mb-0.5">{t("footerBulk")}</h3>
              <p className="text-xs font-bold text-white/60">{t("footerBulkList")}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/8 border border-white/10">
            <div className="w-10 h-10 rounded-xl bg-[#D4A94E]/20 flex items-center justify-center shrink-0">
              <Globe className="w-5 h-5 text-[#D4A94E]" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D4A94E] mb-0.5">{t("footerChain")}</h3>
              <p className="text-xs font-bold text-white/60">{t("footerChainList")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 text-center md:text-left mb-10">

          {/* Brand */}
          <div className="col-span-1 md:col-span-4 flex flex-col items-center md:items-start">
            <div className="mb-5 bg-white rounded-xl px-4 py-2 inline-block">
              <Image
                src="/aaiza-logo.jpg"
                alt="AAIZA Food Trading FZCO"
                width={160}
                height={80}
                className="h-14 w-auto object-contain mix-blend-multiply"
              />
            </div>
            <p className="text-xs text-white/60 font-bold leading-relaxed max-w-xs uppercase tracking-wider mb-5">
              {t("footerBrand")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4A94E] text-[#093A31] font-black text-[11px] uppercase tracking-widest hover:bg-[#B8862D] transition-all"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-[#D4A94E] font-black mb-5 text-[10px] uppercase tracking-[0.25em]">{t("footerOrg")}</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("navAbout")}</Link></li>
              <li><Link href="/export" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("navExport")}</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("navProducts")}</Link></li>
              <li><Link href="/contact" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("navContact")}</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-[#D4A94E] font-black mb-5 text-[10px] uppercase tracking-[0.25em]">{t("footerCommodities")}</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("footerBiscuits")}</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("footerCandies")}</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("footerLollipops")}</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-white/60 hover:text-white transition-colors uppercase tracking-wider">{t("footerGums")}</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-span-1 md:col-span-3 text-center md:text-left">
            <h3 className="text-[#D4A94E] font-black mb-5 text-[10px] uppercase tracking-[0.25em]">{t("footerComm")}</h3>
            <ul className="space-y-4">
              <li className="flex flex-col md:flex-row items-center md:items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4A94E] shrink-0 mt-0.5" />
                <span className="text-[11px] font-bold text-white/60 uppercase tracking-wider leading-relaxed">
                  AAIZA Food Trading FZCO • Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE
                </span>
              </li>
              <li className="flex flex-col md:flex-row items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4A94E] shrink-0" />
                <a href="tel:+971545897386" className="text-[11px] font-bold text-white/60 hover:text-white uppercase tracking-wider transition-colors">+971545897386</a>
              </li>
              <li className="flex flex-col md:flex-row items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4A94E] shrink-0" />
                <a href="mailto:AAIZAFOODTRADING@GMAIL.COM" className="text-[11px] font-bold text-white/60 hover:text-white uppercase tracking-wider transition-colors">
                  AAIZAFOODTRADING@GMAIL.COM
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[10px] text-white/40 font-bold tracking-[0.18em] uppercase">
            &copy; {new Date().getFullYear()} AAIZA Food Trading FZCO • Dubai, UAE.
          </p>
          <p className="text-[10px] text-white/40 font-bold tracking-[0.18em] uppercase">
            Designed by{" "}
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

      {/* Giant AAIZA Wordmark — Nectar Style */}
      <div className="w-full overflow-hidden select-none pointer-events-none pb-0 -mb-2">
        <div className="text-center leading-none">
          <span
            className="font-black tracking-tighter lowercase text-white/8 heading-font block"
            style={{ fontSize: "clamp(5rem, 20vw, 18rem)", lineHeight: 0.85 }}
          >
            aaiza
          </span>
        </div>
      </div>
    </footer>
  );
}
