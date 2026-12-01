"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  Send,
  ChevronDown,
  ShieldCheck,
  Ship,
  Globe,
  CheckCircle2,
  Package,
  Award,
  TrendingUp,
  Heart,
  Layers,
} from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Certificates from "@/components/Certificates";

const WorldMap = dynamic(() => import("@/components/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="py-20 bg-[#FAF8F3] h-[420px] flex items-center justify-center text-[#082E26]/40 font-semibold tracking-[0.2em] uppercase text-xs">
      Loading Global Trade Network...
    </div>
  ),
});

const collections = [
  {
    id: "lollipops",
    title: "Lollipops & Bubblegum",
    subtitle: "BABA Lovely Pops, Whistle Pops & Gum Pops",
    count: "12+ Export SKUs",
    image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png",
    bg: "bg-[#FAF8F3]",
  },
  {
    id: "biscuits",
    title: "Cream Biscuits & Wafers",
    subtitle: "DJ Cremo, American Biscuits & Butter Cookies",
    count: "18+ Export SKUs",
    image: "/transparent/DJ CREMO COMBINE.png",
    bg: "bg-[#F1EBE0]/80",
  },
  {
    id: "candies",
    title: "Candies & Toffees",
    subtitle: "Choco Eclairs, Milk Candy & Tang-y Tamarind",
    count: "22+ Export SKUs",
    image: "/transparent/DJ Choco Eclairs Jar Markup.png",
    bg: "bg-[#FAF8F3]",
  },
  {
    id: "chocolates",
    title: "Chocolates & Cones",
    subtitle: "DJ Conico Crispy Cones, Cocovibe & Maravila",
    count: "15+ Export SKUs",
    image: "/transparent/DJ Conico Chocolate.png",
    bg: "bg-[#F1EBE0]/80",
  },
];

const bestsellers = [
  { id: 101, name: "BABA Lovely Pop Strawberry", cat: "Lollipops", tab: "lollipops", image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png", fmt: "Counter Jar / Pouch" },
  { id: 102, name: "DJ Cremo Chocolate & Vanilla", cat: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ CREMO COMBINE.png", fmt: "Display Carton" },
  { id: 103, name: "DJ Conico Chocolate Crunch", cat: "Chocolates", tab: "chocolates", image: "/transparent/DJ Conico Chocolate.png", fmt: "Jar & Retail Pack" },
  { id: 104, name: "DJ Choco Eclairs Jar", cat: "Candies & Toffees", tab: "chocolates", image: "/transparent/DJ Choco Eclairs Jar Markup.png", fmt: "Bulk Wholesale Jar" },
  { id: 105, name: "DJ American Biscuits", cat: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ American Biscuits Markup Combine.png", fmt: "Export Master Case" },
  { id: 106, name: "DJ Butter Cookies", cat: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ BUTTER COOKIES.png", fmt: "Family Pack" },
  { id: 107, name: "DJ Cocovibe Milk Chocolate", cat: "Chocolates", tab: "chocolates", image: "/transparent/DJ Cocovibe Markup.png", fmt: "Display Box" },
  { id: 108, name: "BABA Lovely Pop Blueberry", cat: "Lollipops", tab: "lollipops", image: "/transparent/BABA LOVELY POP BLUEBERRY MARKUP.png", fmt: "Counter Jar / Pouch" },
];

const stats = [
  { val: "25+", label: "Export Nations", icon: Globe },
  { val: "100+", label: "Halal SKUs", icon: Package },
  { val: "10+", label: "Years Trading", icon: Award },
  { val: "99%", label: "On-Time Freight", icon: TrendingUp },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"all" | "lollipops" | "biscuits" | "chocolates">("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [containerType, setContainerType] = useState("40ft High Cube (FCL)");
  const [productMix, setProductMix] = useState("Assorted Mix (Lollipops + Biscuits + Toffees)");
  const [targetPort, setTargetPort] = useState("Port Jebel Ali, Dubai (UAE & GCC)");
  const [estimatedBoxes, setEstimatedBoxes] = useState("~2,600 Master Cartons");

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const handleContainerChange = (type: string) => {
    setContainerType(type);
    if (type.includes("20ft")) setEstimatedBoxes("~1,250 Master Cartons");
    else if (type.includes("40ft")) setEstimatedBoxes("~2,600 Master Cartons");
    else setEstimatedBoxes("~150 – 500 Cartons (LCL)");
  };

  const displayed = activeTab === "all" ? bestsellers : bestsellers.filter((p) => p.tab === activeTab);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F3] text-[#0F1F1B] overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════════
          HERO — ARCHITECTURAL DUBAI TRADING HOUSE SHOWCASE
      ══════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[calc(100vh-100px)] flex items-center overflow-hidden bg-[#082E26]">
        {/* Subtle Gold Ambient Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/5 w-[560px] h-[560px] rounded-full bg-[#C59B43]/12 blur-[130px]" />
          <div className="absolute bottom-1/4 left-1/6 w-[420px] h-[420px] rounded-full bg-[#D4A94E]/8 blur-[110px]" />
        </div>

        {/* Fine Architectural Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#D4A94E 1px, transparent 1px), linear-gradient(90deg, #D4A94E 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Subtle Dubai Skyline Architectural Sketch */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt=""
            fill
            className="object-cover object-center mix-blend-luminosity"
            sizes="100vw"
            priority
          />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">

            {/* Left Column — Editorial Headline & Executive KPIs */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white/[0.06] border border-[#C59B43]/35 text-[#D4A94E] text-[10px] font-bold uppercase tracking-[0.22em] mb-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A94E] animate-pulse" />
                <span>AAIZA FOOD TRADING FZCO · DUBAI, UAE</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="heading-font text-5xl sm:text-6xl lg:text-[4.5rem] font-semibold text-white leading-[0.98] tracking-tight mb-6"
              >
                Fine{" "}
                <span className="italic text-[#D4A94E] font-medium">Confectionery</span>
                <br />
                Traded Globally
                <br />
                from{" "}
                <span className="relative inline-block italic text-[#D4A94E]">
                  Dubai.
                  <svg className="absolute -bottom-1.5 left-0 w-full" viewBox="0 0 200 10" fill="none">
                    <path d="M2 7 Q 65 2, 198 6" stroke="#C59B43" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-white/75 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-medium"
              >
                A premier UAE confectionery trading house exporting certified Halal lollipops, cream biscuits, eclairs, and crispy chocolate cones in 20ft &amp; 40ft container loads across GCC, Africa, and Asia.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-wrap gap-3.5 mb-11"
              >
                <Link
                  href="/products"
                  className="h-12 px-7 rounded-md bg-[#D4A94E] hover:bg-[#C59B43] text-[#051F1A] font-bold text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2.5 transition-all shadow-lg shadow-black/20"
                >
                  <span>Explore Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="h-12 px-7 rounded-md bg-white/[0.08] hover:bg-white/[0.14] border border-white/20 text-white font-bold text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-all"
                >
                  <span>Request Trade Quote</span>
                </Link>
              </motion.div>

              {/* Executive Stats Bar */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-7 border-t border-white/15"
              >
                {stats.map((s, i) => (
                  <div key={i}>
                    <div className="text-2xl sm:text-3xl font-semibold text-white heading-font leading-none mb-1">
                      {s.val}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                      {s.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Column — Real AAIZA Container Loading Gallery */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6 relative"
            >
              <div className="grid grid-cols-12 gap-4 items-start">
                {/* Primary Container Image: Conico Crispy Cone + AAIZA Master Cartons */}
                <div className="col-span-7 rounded-2xl overflow-hidden border border-[#C59B43]/40 shadow-2xl bg-[#051F1A] group">
                  <div className="relative aspect-[2/3] w-full overflow-hidden">
                    <Image
                      src="/export/aaiza-conico-container.jpg"
                      alt="AAIZA Food Trading FZCO Conico Crispy Cone Container Export"
                      fill
                      className="object-contain group-hover:scale-[1.02] transition-transform duration-700"
                      sizes="(max-width: 768px) 60vw, 360px"
                      priority
                    />
                  </div>
                  <div className="px-4 py-3 bg-[#051F1A] border-t border-[#C59B43]/25 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A94E]">
                        40FT FCL · Master Cartons
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white heading-font leading-tight">
                        Conico Crispy Cones
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secondary Container Column: BABA Lovely Pops + Certification Box */}
                <div className="col-span-5 flex flex-col gap-3.5">
                  <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-2xl bg-[#051F1A] group">
                    <div className="relative aspect-[2/3] w-full overflow-hidden">
                      <Image
                        src="/export/aaiza-lovelypop-container.jpg"
                        alt="AAIZA Food Trading FZCO BABA Lovely Pops Bubble Gum Export"
                        fill
                        className="object-contain group-hover:scale-[1.02] transition-transform duration-700"
                        sizes="(max-width: 768px) 40vw, 260px"
                        priority
                      />
                    </div>
                    <div className="px-3.5 py-2.5 bg-[#051F1A] border-t border-[#C59B43]/25">
                      <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A94E]">
                        Wholesale Pouches
                      </div>
                      <div className="text-xs font-semibold text-white heading-font">
                        BABA Lovely Pops
                      </div>
                    </div>
                  </div>

                  {/* Export Assurance Card */}
                  <div className="rounded-2xl bg-[#FAF8F3] p-4 border border-[#C59B43]/40 shadow-xl flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#B8862D]">
                        Export Standard
                      </span>
                      <ShieldCheck className="w-4 h-4 text-[#082E26]" />
                    </div>
                    <div className="heading-font text-base sm:text-lg font-semibold text-[#082E26] leading-tight">
                      100% Halal &amp; Jebel Ali Ready
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>

        {/* Scroll Cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-45">
          <span className="text-white text-[9px] font-bold uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown className="w-4 h-4 text-[#D4A94E] animate-bounce" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          REFINED EXPORT TICKER STRIP
      ══════════════════════════════════════════════════════════ */}
      <div className="bg-[#C59B43] overflow-hidden py-3 border-y border-[#082E26]/15">
        <div className="flex gap-10 animate-[marquee_28s_linear_infinite] whitespace-nowrap">
          {[...Array(4)]
            .flatMap(() => [
              "25+ Export Nations",
              "100% Halal Certified",
              "DP World Jebel Ali Dispatch",
              "20FT & 40FT FCL Containers",
              "24h Commercial Quotations",
              "B2B Wholesale & Private Label",
            ])
            .map((item, i) => (
              <span
                key={i}
                className="text-[#051F1A] font-bold text-[11px] uppercase tracking-[0.2em] shrink-0"
              >
                {item} &nbsp; ◆
              </span>
            ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          BRAND HERITAGE & DUBAI PRESENCE
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left — Dubai Architectural Framing */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-[430px] sm:h-[470px] rounded-2xl overflow-hidden border border-[#C59B43]/30 bg-[#F1EBE0] shadow-lg">
                <Image
                  src="/dubai/dubai-burj-sketch.jpg"
                  alt="Dubai Architecture Sketch"
                  fill
                  className="object-cover object-center mix-blend-multiply opacity-85"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082E26]/85 via-[#082E26]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="bg-white/95 backdrop-blur-md rounded-xl p-4 border border-[#C59B43]/25 flex items-center gap-4 shadow-md">
                    <div className="w-11 h-11 rounded-lg bg-[#082E26] flex items-center justify-center shrink-0">
                      <Ship className="w-5 h-5 text-[#D4A94E]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8862D]">
                        Headquarters · UAE
                      </div>
                      <div className="text-xs font-semibold text-[#082E26] leading-snug">
                        Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Editorial Accent */}
              <div className="hidden sm:flex absolute -top-5 -right-5 w-28 h-28 rounded-xl bg-white border border-[#C59B43]/35 shadow-xl items-center justify-center p-3">
                <div className="relative w-full h-full">
                  <Image
                    src="/transparent/DJ CREMO COMBINE.png"
                    alt="DJ Cremo"
                    fill
                    className="object-contain"
                    sizes="100px"
                  />
                </div>
              </div>
            </div>

            {/* Right — Editorial Story */}
            <div className="lg:col-span-6">
              <span className="editorial-kicker text-[#B8862D] block mb-3">
                Our Heritage · Dubai Presence
              </span>
              <h2 className="heading-font text-4xl sm:text-5xl font-semibold text-[#082E26] leading-[1.06] mb-5">
                Where Confectionery Craft Meets{" "}
                <span className="italic text-[#B8862D]">International Trade</span>
              </h2>
              <p className="text-[#4A5D58] text-sm sm:text-base leading-relaxed mb-7 font-medium">
                Headquartered at <strong className="text-[#082E26]">Building A1, Dubai Digital Park, Dubai Silicon Oasis</strong>, AAIZA FOOD TRADING FZCO bridges high-capacity manufacturing with maritime corridors across the GCC, East &amp; West Africa, and South Asia. Every jar, pouch, and master carton is engineered for shelf appeal and climate resilience.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  {
                    icon: ShieldCheck,
                    title: "Halal & ISO Certified Quality",
                    desc: "Full food safety compliance, Health & Origin certificates for smooth global customs.",
                  },
                  {
                    icon: Layers,
                    title: "Shelf-Ready & Multilingual Packs",
                    desc: "Counter jars, retail pouches, and master display cartons tailored for regional retail.",
                  },
                  {
                    icon: Globe,
                    title: "Consolidated Mixed Containers",
                    desc: "Combine lollipops, cream biscuits, eclairs, and chocolates within a single FCL shipment.",
                  },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-[#082E26]/10"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F1EBE0] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#082E26]" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#082E26] mb-0.5">
                          {item.title}
                        </div>
                        <p className="text-xs text-[#4A5D58] font-medium leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#082E26] hover:text-[#B8862D] transition-colors border-b border-[#C59B43] pb-1.5"
              >
                <span>Read Our Corporate Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          REAL CONTAINER LOADING & MASTER CARTON GALLERY
      ══════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-[#F1EBE0]/60 border-y border-[#082E26]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="editorial-kicker text-[#B8862D] block mb-2">
                Export Packaging · Direct From Warehouse
              </span>
              <h2 className="heading-font text-3xl sm:text-5xl font-semibold text-[#082E26]">
                AAIZA Branded{" "}
                <span className="italic text-[#B8862D]">Container Loads</span>
              </h2>
            </div>
            <Link
              href="/export"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#082E26] hover:text-[#B8862D] transition-colors"
            >
              <span>View Export Capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Conico Crispy Cone */}
            <div className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#082E26]/10 shadow-xs hover:shadow-lg transition-all grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#FAF8F3]">
                <Image
                  src="/export/aaiza-conico-container.jpg"
                  alt="AAIZA Conico Crispy Cone Container Load"
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 280px"
                />
              </div>
              <div className="sm:col-span-6 flex flex-col justify-between h-full py-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8862D] block mb-2">
                    Chocolate &amp; Crispy Cones
                  </span>
                  <h3 className="heading-font text-2xl sm:text-3xl font-semibold text-[#082E26] leading-tight mb-3">
                    Conico Crispy Cone · Master Cartons
                  </h3>
                  <p className="text-xs text-[#4A5D58] font-medium leading-relaxed mb-4">
                    Packed in AAIZA FOOD TRADING FZCO heavy-duty corrugated cartons for 20ft &amp; 40ft container shipping.
                  </p>
                  <div className="space-y-1.5 text-[11px] font-semibold text-[#082E26] mb-5">
                    <div>• 40FT HC: ~2,600 Master Cartons</div>
                    <div>• Packaging: Display Jar + Export Box</div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#082E26] hover:bg-[#C59B43] text-white hover:text-[#051F1A] font-bold text-[11px] uppercase tracking-[0.16em] transition-colors"
                >
                  <span>Request FCL Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Card 2: BABA Lovely Pops */}
            <div className="group bg-white rounded-2xl p-4 sm:p-5 border border-[#082E26]/10 shadow-xs hover:shadow-lg transition-all grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#FAF8F3]">
                <Image
                  src="/export/aaiza-lovelypop-container.jpg"
                  alt="AAIZA BABA Lovely Pops Container Load"
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 280px"
                />
              </div>
              <div className="sm:col-span-6 flex flex-col justify-between h-full py-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8862D] block mb-2">
                    Lollipops &amp; Bubblegum
                  </span>
                  <h3 className="heading-font text-2xl sm:text-3xl font-semibold text-[#082E26] leading-tight mb-3">
                    BABA Lovely Pops · Wholesale Cartons
                  </h3>
                  <p className="text-xs text-[#4A5D58] font-medium leading-relaxed mb-4">
                    High-barrier wholesale pouches &amp; branded AAIZA export cartons tailored for GCC, African &amp; Asian retail.
                  </p>
                  <div className="space-y-1.5 text-[11px] font-semibold text-[#082E26] mb-5">
                    <div>• 100% Halal Certified Line</div>
                    <div>• Packaging: Retail Pouch + Export Box</div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#082E26] hover:bg-[#C59B43] text-white hover:text-[#051F1A] font-bold text-[11px] uppercase tracking-[0.16em] transition-colors"
                >
                  <span>Request FCL Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          FOUR SIGNATURE CONFECTIONERY LINES
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="editorial-kicker text-[#B8862D] block mb-2">
                Curated Collections
              </span>
              <h2 className="heading-font text-4xl sm:text-5xl font-semibold text-[#082E26]">
                Four Signature Lines
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold uppercase tracking-[0.18em] text-[#082E26] hover:text-[#B8862D] inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore All 100+ SKUs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((col, i) => (
              <Link
                key={i}
                href="/products"
                className={cn(
                  "group rounded-2xl p-6 border border-[#082E26]/10 hover:border-[#C59B43] transition-all duration-300 hover:shadow-lg flex flex-col justify-between",
                  col.bg
                )}
              >
                <div className="relative h-44 w-full mb-5">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                    sizes="240px"
                  />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8862D] mb-1">
                    {col.count}
                  </div>
                  <h3 className="heading-font text-2xl font-semibold text-[#082E26] leading-tight group-hover:text-[#B8862D] transition-colors mb-1.5">
                    {col.title}
                  </h3>
                  <p className="text-xs text-[#4A5D58] font-medium mb-4">{col.subtitle}</p>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#082E26]">
                    View Line <ArrowRight className="w-3 h-3 text-[#B8862D]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          EXPORT PORTFOLIO — DARK EMERALD INTERACTIVE GRID
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#082E26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="editorial-kicker text-[#D4A94E] block mb-2">
                Export Portfolio
              </span>
              <h2 className="heading-font text-4xl sm:text-5xl font-semibold text-white">
                Fast-Moving Wholesale SKUs
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Highlights" },
                { id: "lollipops", label: "Lollipops" },
                { id: "biscuits", label: "Biscuits" },
                { id: "chocolates", label: "Chocolates" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-5 py-2 rounded-md text-[11px] font-bold uppercase tracking-[0.16em] transition-all cursor-pointer border",
                    activeTab === tab.id
                      ? "bg-[#D4A94E] text-[#051F1A] border-[#D4A94E]"
                      : "bg-white/[0.06] text-white/70 border-white/15 hover:bg-white/[0.12] hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {displayed.map((item) => {
                const isFav = favorites.includes(item.id);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -4 }}
                    className="bg-white/[0.05] rounded-2xl p-4 border border-white/10 hover:border-[#D4A94E]/45 transition-all group relative"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setFavorites((p) =>
                          p.includes(item.id) ? p.filter((id) => id !== item.id) : [...p, item.id]
                        )
                      }
                      className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
                      aria-label="Favorite item"
                    >
                      <Heart
                        className={cn(
                          "w-3.5 h-3.5 transition-colors",
                          isFav ? "fill-[#D4A94E] text-[#D4A94E]" : "text-white/50"
                        )}
                      />
                    </button>

                    <div className="relative aspect-square w-full rounded-xl bg-white/[0.07] mb-4 flex items-center justify-center overflow-hidden p-4">
                      <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
                        <Image src={item.image} alt={item.name} fill className="object-contain p-1" sizes="210px" />
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-base font-semibold text-white heading-font leading-tight truncate">
                          {item.name}
                        </h4>
                        <p className="text-[10px] font-medium text-white/55 uppercase tracking-[0.14em] truncate mt-1">
                          {item.cat} · {item.fmt}
                        </p>
                        <div className="flex gap-0.5 mt-1.5 text-[#D4A94E]">
                          {[...Array(5)].map((_, si) => (
                            <Star key={si} className="w-2.5 h-2.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <Link
                        href={`/contact?items=${item.id}`}
                        className="w-9 h-9 rounded-lg bg-[#D4A94E] hover:bg-[#C59B43] text-[#051F1A] flex items-center justify-center shrink-0 transition-all"
                        aria-label={`Inquire about ${item.name}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-md bg-white/[0.08] hover:bg-white/[0.15] border border-white/20 text-white font-bold text-xs uppercase tracking-[0.18em] transition-all"
            >
              <span>Browse Full Export Catalog</span>
              <ArrowRight className="w-4 h-4 text-[#D4A94E]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          PRIVATE LABEL & CONTAINER CALCULATOR
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-5">
              <span className="editorial-kicker text-[#B8862D] block mb-3">
                Private Label &amp; Bulk Logistics
              </span>
              <h2 className="heading-font text-4xl sm:text-5xl font-semibold text-[#082E26] leading-[1.06] mb-5">
                Bespoke Export &amp;{" "}
                <span className="italic text-[#B8862D]">Container Spec</span>
              </h2>
              <p className="text-[#4A5D58] text-sm sm:text-base leading-relaxed mb-7 font-medium">
                Whether you require private-label retail pouches or mixed 40ft High Cube shipments from Jebel Ali Port, configure your container specification for an immediate FOB / CIF quotation.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  "Custom OEM branding & multi-lingual GCC / Africa packaging",
                  "Complete Certificate of Origin, Halal & Health Certificates",
                  "Direct maritime dispatch via DP World Jebel Ali Port",
                ].map((txt, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-[#0F1F1B] font-medium">
                    <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                    <span>{txt}</span>
                  </li>
                ))}
              </ul>

              <div className="relative h-32 w-full max-w-xs">
                <Image
                  src="/transparent/DJ American Biscuits Markup Combine.png"
                  alt="DJ American Biscuits Export Cartons"
                  fill
                  className="object-contain object-left"
                  sizes="280px"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#082E26] rounded-2xl p-6 sm:p-9 shadow-2xl border border-[#C59B43]/30">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <h3 className="text-2xl font-semibold text-white heading-font">
                    Custom Export Specification
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] bg-[#D4A94E]/15 text-[#D4A94E] px-3 py-1.5 rounded border border-[#D4A94E]/30">
                    Dubai Hub
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: "Container Size",
                      value: containerType,
                      opts: [
                        "40ft High Cube (FCL)",
                        "20ft Standard (FCL)",
                        "LCL Mixed Pallets",
                      ],
                      onChange: handleContainerChange,
                    },
                    {
                      label: "Confectionery Assortment",
                      value: productMix,
                      opts: [
                        "Assorted Mix (Lollipops + Biscuits + Toffees)",
                        "Lollipops & Bubblegum Special Container",
                        "Cookies & Crispy Cream Wafers Collection",
                        "Candies & Eclairs Wholesale Pouch Load",
                      ],
                      onChange: setProductMix,
                    },
                    {
                      label: "Destination Port",
                      value: targetPort,
                      opts: [
                        "Port Jebel Ali, Dubai (UAE & GCC)",
                        "Port of Mombasa (Kenya / East Africa)",
                        "Port of Lagos / Apapa (Nigeria / West Africa)",
                        "Port of Tema (Ghana / West Africa)",
                        "Port of Jeddah (Saudi Arabia)",
                      ],
                      onChange: setTargetPort,
                    },
                  ].map((field, i) => (
                    <div key={i}>
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A94E] block mb-1.5">
                        0{i + 1}. {field.label}
                      </label>
                      <div className="relative">
                        <select
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="w-full h-11 px-4 rounded-lg bg-white text-[#0F1F1B] font-semibold text-xs sm:text-sm appearance-none outline-none focus:ring-2 focus:ring-[#D4A94E]/50 cursor-pointer"
                        >
                          {field.opts.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#4A5D58] absolute right-3.5 top-3.5 pointer-events-none" />
                      </div>
                    </div>
                  ))}

                  <div className="p-4 rounded-lg bg-white/[0.07] border border-white/15 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A94E] block">
                        Est. Packing Volume
                      </span>
                      <span className="text-base font-semibold text-white">{estimatedBoxes}</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] bg-[#D4A94E] text-[#051F1A] px-3 py-1.5 rounded">
                      Halal Verified
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/971545897386?text=${encodeURIComponent(
                      `Hello AAIZA FOOD TRADING FZCO Dubai Trade Desk,\n• Container: ${containerType}\n• Assortment: ${productMix}\n• Destination: ${targetPort}\n• Est. Cartons: ${estimatedBoxes}\nPlease share FOB / CIF pricing.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 bg-[#D4A94E] hover:bg-[#C59B43] text-[#051F1A] font-bold uppercase tracking-[0.18em] text-xs rounded-lg flex items-center justify-center gap-2 transition-all shadow-lg"
                  >
                    <span>Request Instant Dubai Quotation</span>
                    <Send className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* World Map */}
      <WorldMap />

      {/* Certificates */}
      <Certificates />
    </div>
  );
}
