"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Target,
  Eye,
  ShieldCheck,
  HeartHandshake,
  FileCheck,
  Anchor,
  Handshake,
  Building2,
  ArrowRight,
  Globe,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutUs() {
  const { t, isRTL } = useLanguage();

  const values = [
    { name: t("value1Name"), icon: ShieldCheck, desc: t("value1Desc") },
    { name: t("value2Name"), icon: HeartHandshake, desc: t("value2Desc") },
    { name: t("value3Name"), icon: FileCheck, desc: t("value3Desc") },
    { name: t("value4Name"), icon: Anchor, desc: t("value4Desc") },
    { name: t("value5Name"), icon: Handshake, desc: t("value5Desc") },
  ];

  return (
    <div
      className="min-h-screen relative overflow-hidden bg-[#041814] text-[#FAF8F3]"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* =========================================================================
          SECTION 1: ARCHITECTURAL DUBAI CORPORATE HERO
      ========================================================================= */}
      <section className="relative pt-12 md:pt-16 pb-16 sm:pb-20 bg-gradient-to-b from-[#041814] to-[#082E26] text-white overflow-hidden border-b border-[#C59B43]/30">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#D4A94E 1px, transparent 1px), linear-gradient(90deg, #D4A94E 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute inset-0 pointer-events-none opacity-[0.08]">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt=""
            fill
            className="object-cover object-bottom invert mix-blend-screen"
            sizes="100vw"
            priority
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white/[0.06] border border-[#C59B43]/35 text-[#D4A94E] text-[10px] font-bold uppercase tracking-[0.22em] mb-6">
              <Building2 className="w-3.5 h-3.5" />
              <span>Dubai Headquarters · Global Trading House</span>
            </div>

            <h1 className="dp-title text-5xl sm:text-6xl md:text-7xl text-white uppercase leading-[0.95] mb-5">
              {t("aboutTitle1")}{" "}
              <span className="text-[#FFD200]">{t("aboutTitle2")}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#B8C9C3] font-medium leading-relaxed max-w-2xl">
              With over 10 years of industry experience, AAIZA Food Trading FZCO connects global markets through quality sourcing, reliable logistics support and timely deliveries. Based in Dubai, a leading global trading hub, we bring buyers and suppliers closer through dependable trade solutions.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20 relative z-10">
        {/* =========================================================================
            SECTION 2: CORPORATE IDENTITY & DUBAI DESK
        ========================================================================= */}
        <div className="w-full rounded-2xl mb-14 p-7 sm:p-10 border border-[#C59B43]/30 bg-[#082E26] shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="bg-[#FAF8F3] px-5 py-3 rounded-xl border border-[#C59B43]/40 shrink-0 shadow-md">
              <Image
                src="/aaiza-logo-v2.png"
                alt="AAIZA Food Trading FZCO"
                width={200}
                height={133}
                className="h-18 w-auto object-contain"
              />
            </div>
            <div>
              <span className="editorial-kicker text-[#D4A94E] block mb-1.5">
                DUBAI HEADQUARTERS · GLOBAL TRADING HOUSE
              </span>
              <h2 className="heading-font text-2xl sm:text-3xl font-semibold text-white mb-2">
                AAIZA Food Trading FZCO
              </h2>
              <p className="text-[#B8C9C3] text-xs sm:text-sm font-medium max-w-lg leading-relaxed">
                From Dubai, we coordinate reliable logistics and timely deliveries while building lasting relationships with buyers and suppliers worldwide.
              </p>
            </div>
          </div>
          <div className="relative w-full md:w-72 h-40 rounded-xl overflow-hidden border border-[#C59B43]/35 bg-[#041814] shrink-0">
            <Image
              src="/dubai/dubai-museum-sketch.jpg"
              alt="Dubai Architectural Landmark"
              fill
              className="object-cover invert mix-blend-screen opacity-80"
              sizes="290px"
            />
          </div>
        </div>

        {/* =========================================================================
            SECTION 3: MISSION & VISION
        ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-[#082E26] text-white p-8 md:p-10 rounded-2xl border border-[#C59B43]/35 shadow-xl flex flex-col justify-center">
            <div className="w-11 h-11 bg-[#041814] border border-[#C59B43]/35 rounded-lg flex items-center justify-center mb-5 text-[#D4A94E]">
              <Target className="w-5 h-5" strokeWidth={2} />
            </div>
            <span className="editorial-kicker text-[#D4A94E] mb-1.5">Purpose</span>
            <h2 className="text-3xl font-semibold text-white mb-3 heading-font">
              {t("aboutMissionTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-[#B8C9C3] font-medium leading-relaxed">
              {t("aboutMissionDesc")}
            </p>
          </div>

          <div className="bg-[#0B3B31] p-8 md:p-10 rounded-2xl border border-[#D4A94E]/40 shadow-xl flex flex-col justify-center">
            <div className="w-11 h-11 bg-[#041814] border border-[#C59B43]/35 rounded-lg flex items-center justify-center mb-5 text-[#D4A94E]">
              <Eye className="w-5 h-5" strokeWidth={2} />
            </div>
            <span className="editorial-kicker text-[#D4A94E] mb-1.5">Direction</span>
            <h2 className="text-3xl font-semibold text-white mb-3 heading-font">
              {t("aboutVisionTitle")}
            </h2>
            <p className="text-xs sm:text-sm text-[#B8C9C3] font-medium leading-relaxed">
              {t("aboutVisionDesc")}
            </p>
          </div>
        </div>

        {/* =========================================================================
            SECTION 4: REAL CONTAINER INFRASTRUCTURE & EXPORT SCALE
        ========================================================================= */}
        <div className="mb-20 bg-[#072720] rounded-2xl p-7 sm:p-10 border border-[#C59B43]/30 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="editorial-kicker text-[#D4A94E] inline-flex items-center gap-2">
                <Globe className="w-3.5 h-3.5" />
                <span>15+ Export Nations</span>
              </span>
              <h2 className="text-3xl sm:text-5xl font-semibold text-white leading-[1.06] heading-font">
                GLOBAL SOURCING ·{" "}
                <span className="italic text-[#D4A94E]">RELIABLE EXPORT SUPPORT</span>
              </h2>
              <p className="text-sm sm:text-base text-[#B8C9C3] font-medium leading-relaxed">
                We work with suppliers and logistics partners to source quality products and coordinate shipments for international buyers. Our focus is on dependable supply, clear communication and timely delivery across the markets we serve.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#041814] border border-[#C59B43]/25">
                  <span className="text-3xl font-semibold text-white heading-font block">100%</span>
                  <span className="text-xs font-bold text-[#B8C9C3] uppercase tracking-wider">
                    Quality Sourcing
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#041814] border border-[#D4A94E]/35">
                  <span className="text-3xl font-semibold text-[#D4A94E] heading-font block">15+</span>
                  <span className="text-xs font-bold text-[#B8C9C3] uppercase tracking-wider">
                    Export nations served
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/export"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D4A94E] text-[#041814] font-bold text-xs uppercase tracking-[0.18em] hover:bg-[#C59B43] transition-all"
                >
                  <span>Explore Logistics &amp; Freight</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                <div className="relative aspect-[2/3] w-full">
                  <Image
                    src="/export/aaiza-conico-container.jpg"
                    alt="AAIZA Conico Crispy Cone Export Cartons"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 280px"
                  />
                </div>
                <div className="px-3.5 py-2.5 text-white border-t border-[#C59B43]/25 bg-[#051F1A]">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A94E] block">
                    Master Carton Ready
                  </span>
                  <span className="text-sm font-semibold heading-font">Conico Crispy Cones</span>
                </div>
              </div>

              <div className="rounded-xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                <div className="relative aspect-[2/3] w-full">
                  <Image
                    src="/export/aaiza-lovelypop-container.jpg"
                    alt="AAIZA BABA Lovely Pops Export Cartons"
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 280px"
                  />
                </div>
                <div className="px-3.5 py-2.5 text-white border-t border-[#C59B43]/25 bg-[#051F1A]">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A94E] block">
                    FCL Container Load
                  </span>
                  <span className="text-sm font-semibold heading-font">BABA Lovely Pops</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 5: CORE VALUES
        ========================================================================= */}
        <div>
          <div className="text-center mb-12">
            <span className="editorial-kicker text-[#D4A94E] block mb-2">
              {t("aboutValuesSub")}
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold text-white heading-font">
              {t("aboutValuesTitle")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#082E26] p-6 rounded-2xl border border-[#C59B43]/25 hover:border-[#D4A94E] transition-all shadow-lg flex flex-col group hover:-translate-y-1 text-center items-center"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#041814] border border-[#C59B43]/35 text-[#D4A94E] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 leading-snug heading-font">
                    {val.name}
                  </h3>
                  <div className="w-8 h-[2px] bg-[#D4A94E] mb-3" />
                  <p className="text-xs text-[#B8C9C3] font-medium leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
