"use client";
import {
  FileText,
  Truck,
  Network,
  ShieldCheck,
  Factory,
  Clock,
  PackageCheck,
  Handshake,
  Download,
  ArrowRight,
  CheckCircle2,
  Award,
  Ship,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import DubaiSkyline from "@/components/DubaiSkyline";

export default function Export() {
  const { t, isRTL } = useLanguage();

  const offerings = [
    {
      name: t("exportOffering1Title"),
      desc: t("exportOffering1Desc"),
      icon: PackageCheck,
      bg: "bg-white border-[#082E26]/10",
    },
    {
      name: t("exportOffering2Title"),
      desc: t("exportOffering2Desc"),
      icon: FileText,
      bg: "bg-[#F1EBE0]/65 border-[#C59B43]/30",
    },
    {
      name: t("exportOffering3Title"),
      desc: t("exportOffering3Desc"),
      icon: Truck,
      bg: "bg-white border-[#082E26]/10",
    },
  ];

  const whyWorkWithUs = [
    { title: t("exportWhy1Title"), desc: t("exportWhy1Desc"), icon: ShieldCheck },
    { title: t("exportWhy2Title"), desc: t("exportWhy2Desc"), icon: Factory },
    { title: t("exportWhy3Title"), desc: t("exportWhy3Desc"), icon: Clock },
  ];

  const howWeWork = [
    { title: t("exportHow1"), icon: Handshake },
    { title: t("exportHow2"), icon: ShieldCheck },
    { title: t("exportHow3"), icon: Network },
    { title: t("exportHow4"), icon: Clock },
  ];

  const b2bBenefits = [
    { title: t("exportBenefit1"), icon: Truck },
    { title: t("exportBenefit2"), icon: FileText },
    { title: t("exportBenefit3"), icon: PackageCheck },
    { title: t("exportBenefit4"), icon: Network },
  ];

  return (
    <div
      className="bg-[#FAF8F3] min-h-screen font-sans text-[#0F1F1B] overflow-x-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* =========================================================================
          SECTION 1: ARCHITECTURAL DUBAI EXPORT HERO
      ========================================================================= */}
      <section className="relative pt-12 md:pt-16 pb-20 sm:pb-24 bg-[#082E26] text-white overflow-hidden border-b border-[#C59B43]/30">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#D4A94E 1px, transparent 1px), linear-gradient(90deg, #D4A94E 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt=""
            fill
            className="object-cover object-bottom mix-blend-luminosity"
            sizes="100vw"
            priority
          />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-md bg-white/[0.06] border border-[#C59B43]/35 text-[#D4A94E] text-[10px] font-bold uppercase tracking-[0.22em] mb-6">
            <Ship className="w-3.5 h-3.5" />
            <span>{t("exportCapabilities")} · DP World Jebel Ali</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl sm:text-6xl md:text-7xl font-semibold text-white heading-font leading-[0.98] mb-5"
          >
            {t("exportDeskTitle").split(" ").map((word, i, arr) => (
              <span
                key={i}
                className={cn("inline-block mr-3", i === arr.length - 1 && "italic text-[#D4A94E]")}
              >
                {word}
              </span>
            ))}
          </motion.h1>

          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto leading-relaxed font-medium mb-8">
            {t("exportDeskDesc")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/catalogue.pdf"
              target="_blank"
              className="inline-flex items-center gap-2 bg-[#D4A94E] hover:bg-[#C59B43] text-[#051F1A] px-7 py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.18em] transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{t("navDownload")}</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/[0.08] hover:bg-white/[0.15] text-white border border-white/20 px-7 py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.18em] transition-all"
            >
              <span>{t("exportContactAgent")}</span>
              <ArrowRight className="w-4 h-4 text-[#D4A94E]" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: FLOATING STATS BAR
      ========================================================================= */}
      <section className="relative z-20 -mt-10 px-4 mb-16">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-[#082E26]/10 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-x divide-[#082E26]/10">
          {[
            { label: t("exportStatsGlobal"), val: "25+", sub: t("exportStatsCountries") },
            { label: t("exportStatsProducts"), val: "100+", sub: t("exportStatsSKUs") },
            { label: t("exportStatsExp"), val: "10+", sub: t("exportStatsYears") },
            { label: t("exportStatsSuccess"), val: "99%", sub: t("exportStatsDelivery") },
          ].map((stat, i) => (
            <div key={i} className="text-center px-3">
              <div className="text-3xl sm:text-4xl font-semibold text-[#082E26] mb-1 heading-font">
                {stat.val}
              </div>
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8862D]">
                {stat.label}
              </div>
              <div className="text-[10px] font-medium text-[#4A5D58] uppercase tracking-wider mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: REAL CONTAINER LOADING & MASTER CARTON PACKAGING SHOWCASE
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="editorial-kicker text-[#B8862D] block mb-2">
              FCL Container Operations
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#082E26] heading-font">
              AAIZA Master Cartons &amp;{" "}
              <span className="italic text-[#B8862D]">Container Dispatch</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5D58] max-w-md font-medium">
            Custom corrugated export master cartons engineered for 20ft &amp; 40ft High Cube maritime freight.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 border border-[#082E26]/10 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#FAF8F3]">
              <Image
                src="/export/aaiza-conico-container.jpg"
                alt="AAIZA Food Trading FZCO Conico Crispy Cone Container Load"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, 280px"
              />
            </div>
            <div className="sm:col-span-6">
              <span className="editorial-kicker text-[#B8862D] block mb-1.5">
                Chocolate Cones &amp; Cookies
              </span>
              <h3 className="heading-font text-2xl sm:text-3xl font-semibold text-[#082E26] mb-2.5 leading-tight">
                Conico Crispy Cone · Container Loading
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed mb-4">
                High-density stacking in AAIZA FOOD TRADING FZCO branded master cartons (~2,600 cartons per 40ft HC).
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#082E26] hover:text-[#B8862D]"
              >
                <span>Get Pricing</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B8862D]" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#082E26]/10 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#FAF8F3]">
              <Image
                src="/export/aaiza-lovelypop-container.jpg"
                alt="AAIZA Food Trading FZCO BABA Lovely Pops Container Load"
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, 280px"
              />
            </div>
            <div className="sm:col-span-6">
              <span className="editorial-kicker text-[#B8862D] block mb-1.5">
                Lollipops &amp; Bubblegum
              </span>
              <h3 className="heading-font text-2xl sm:text-3xl font-semibold text-[#082E26] mb-2.5 leading-tight">
                BABA Lovely Pops · Bulk Export Freight
              </h3>
              <p className="text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed mb-4">
                Moisture-barrier pouches and display jars secured for long-haul oceanic transit to GCC &amp; Africa.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#082E26] hover:text-[#B8862D]"
              >
                <span>Get Pricing</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B8862D]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: 3 CORE COMPETENCY CARDS
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-20">
        <div className="mb-10">
          <span className="editorial-kicker text-[#B8862D] block mb-2">
            {t("exportCoreCompetencies")}
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#082E26] heading-font">
            {t("exportOfferingsTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offerings.map((offer, i) => {
            const Icon = offer.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                className={cn(
                  "rounded-2xl p-7 border flex flex-col justify-between min-h-[250px] shadow-2xs transition-all hover:border-[#C59B43]",
                  offer.bg
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border border-[#C59B43]/30 flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5 text-[#082E26]" strokeWidth={2} />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-[#082E26] mb-2 heading-font">
                    {offer.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed mb-5">
                    {offer.desc}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-[#082E26] font-bold text-[11px] uppercase tracking-[0.16em] hover:text-[#B8862D] transition-colors"
                  >
                    <span>{t("exportLearnMore")}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B8862D]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: EMERALD EXPORT STRENGTH BANNER
      ========================================================================= */}
      <section className="mb-20 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto rounded-2xl bg-[#082E26] relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center border border-[#C59B43]/35 shadow-xl">
          <div className="lg:col-span-8 p-8 sm:p-12">
            <span className="editorial-kicker text-[#D4A94E] block mb-2">
              {t("exportStrengthTitle")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4 heading-font">
              {t("exportBuiltFor")}
            </h2>
            <p className="text-white/75 text-sm sm:text-base font-medium leading-relaxed mb-7 max-w-xl">
              {t("exportStrengthDesc")}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                t("exportQualityAssurance"),
                t("exportCompliance"),
                t("exportSecureLogistics"),
                t("exportSupport247"),
              ].map((item, j) => (
                <div key={j} className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-[#D4A94E]" />
                  </div>
                  <span className="text-white font-semibold uppercase tracking-[0.12em] text-xs">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 p-8 flex flex-col items-center justify-center bg-[#051F1A]/65 h-full border-t lg:border-t-0 lg:border-l border-white/10">
            <div className="bg-[#FAF8F3] p-7 rounded-2xl shadow-md text-center border border-[#C59B43]/30 w-full max-w-xs">
              <Award className="w-10 h-10 text-[#B8862D] mx-auto mb-3" />
              <span className="editorial-kicker text-[#082E26] block mb-1">
                {t("exportCertified")}
              </span>
              <span className="text-[#082E26] font-semibold text-2xl heading-font block">
                {t("exportGlobalExporter")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: WHY WORK WITH US + DUBAI HQ
      ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <span className="editorial-kicker text-[#B8862D] mb-2 block">
              {t("exportAdvantageSub")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#082E26] mb-7 heading-font">
              {t("exportWhyWorkTitle")}
            </h2>
            <div className="space-y-4">
              {whyWorkWithUs.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="flex gap-4 p-5 rounded-xl bg-white border border-[#082E26]/10 shadow-2xs"
                  >
                    <div className="shrink-0 w-11 h-11 bg-[#F1EBE0] rounded-lg flex items-center justify-center text-[#082E26]">
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-[#082E26] mb-1 heading-font">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <DubaiSkyline variant="card" className="mb-4" />
            <div className="flex items-center justify-between p-4 rounded-xl bg-white border border-[#082E26]/10">
              <div className="flex items-center gap-2.5">
                <Ship className="w-5 h-5 text-[#B8862D]" />
                <span className="font-bold text-xs uppercase tracking-[0.14em] text-[#082E26]">
                  {t("exportVerifiedAgent")}
                </span>
              </div>
              <span className="text-xs font-semibold text-[#4A5D58]">{t("exportInstantQuotes")}</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: HOW WE WORK & B2B BENEFITS
      ========================================================================= */}
      <section className="bg-[#F1EBE0]/65 border-y border-[#082E26]/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-7 sm:p-9 rounded-2xl border border-[#082E26]/10 shadow-2xs">
              <h3 className="text-3xl font-semibold text-[#082E26] mb-6 heading-font">
                {t("exportHowWorkTitle")}
              </h3>
              <div className="space-y-3">
                {howWeWork.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-3.5 rounded-xl bg-[#FAF8F3]">
                    <div className="w-10 h-10 bg-[#F1EBE0] text-[#B8862D] rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-[#082E26] uppercase tracking-[0.12em]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#082E26] text-white p-7 sm:p-9 rounded-2xl border border-[#C59B43]/30 shadow-md">
              <h3 className="text-3xl font-semibold text-white mb-6 heading-font">
                {t("exportB2BBenefitsTitle")}
              </h3>
              <div className="space-y-3">
                {b2bBenefits.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-white/[0.06] border border-white/10"
                  >
                    <div className="w-10 h-10 bg-[#D4A94E] text-[#051F1A] rounded-lg flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-white uppercase tracking-[0.12em]">
                      {item.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: DUBAI JEBEL ALI HQ CTA
      ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-[#C59B43]/35 p-7 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 relative aspect-[2/3] max-w-[270px] mx-auto w-full rounded-xl overflow-hidden bg-[#FAF8F3] border border-[#C59B43]/30">
              <Image
                src="/export/aaiza-lovelypop-container.jpg"
                alt="AAIZA Dubai Export Hub"
                fill
                className="object-contain"
                sizes="270px"
              />
            </div>

            <div className="md:col-span-8 text-center md:text-left">
              <span className="editorial-kicker text-[#B8862D] inline-flex items-center gap-2 mb-3">
                <span className="w-2 h-2 bg-[#082E26] rounded-full animate-pulse" />
                <span>{t("exportStrategicHQ")} · Dubai, UAE</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-semibold text-[#082E26] mb-3 heading-font">
                {t("exportReadyToExpand")}
              </h2>
              <p className="text-xs sm:text-sm text-[#4A5D58] font-medium max-w-xl mb-5 leading-relaxed">
                {t("exportHubDesc")}
              </p>

              <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-6">
                {["Port Jebel Ali (Dubai HQ)", "Port Rashid, Dubai", "Port of Mombasa", "Port of Lagos"].map((port, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 rounded bg-[#FAF8F3] border border-[#082E26]/12 text-[#082E26] font-bold text-[10px] uppercase tracking-[0.14em]"
                  >
                    {port}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <Link
                  href="/contact"
                  className="bg-[#082E26] text-[#FAF8F3] px-7 py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.18em] hover:bg-[#051F1A] transition-all"
                >
                  {t("exportGetStarted")}
                </Link>
                <Link
                  href="/products"
                  className="bg-[#FAF8F3] text-[#082E26] border border-[#C59B43]/50 px-7 py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.18em] hover:bg-[#F1EBE0] transition-all"
                >
                  {t("heroViewProducts")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
