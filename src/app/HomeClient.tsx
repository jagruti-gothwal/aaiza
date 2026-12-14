"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
  Send,
  ChevronDown,
  ShieldCheck,
  Ship,
  Globe,
  CheckCircle2,
  Package,
  Award,
  TrendingUp,
} from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Certificates from "@/components/Certificates";

const WorldMap = dynamic(() => import("@/components/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="py-20 bg-[#04211B] h-[420px] flex items-center justify-center text-[#FFD200]/70 font-semibold tracking-[0.2em] uppercase text-xs">
      Loading Global Trade Network...
    </div>
  ),
});

const collections = [
  {
    id: "lollipops",
    title: "Lollipops & Bubblegum",
    subtitle: "BABA Lovely Pops, Whistle Pops & Gum Pops",
    count: "12+ SKUs",
    image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png",
    gradient: "from-[#E11D48] via-[#BE123C] to-[#881337]",
  },
  {
    id: "biscuits",
    title: "Cream Biscuits & Wafers",
    subtitle: "DJ Cremo, American Biscuits & Butter Cookies",
    count: "18+ SKUs",
    image: "/transparent/DJ CREMO COMBINE.png",
    gradient: "from-[#22C55E] via-[#15803D] to-[#14532D]",
  },
  {
    id: "candies",
    title: "Candies & Toffees",
    subtitle: "Choco Eclairs, Milk Candy & Tang-y Tamarind",
    count: "22+ SKUs",
    image: "/transparent/DJ Choco Eclairs Jar Markup.png",
    gradient: "from-[#EC4899] via-[#BE185D] to-[#831843]",
  },
  {
    id: "chocolates",
    title: "Chocolates & Cones",
    subtitle: "DJ Conico Crispy Cones, Cocovibe & Maravila",
    count: "15+ SKUs",
    image: "/transparent/DJ Conico Chocolate.png",
    gradient: "from-[#2563EB] via-[#1D4ED8] to-[#1E3A8A]",
  },
];

const bestsellers = [
  {
    id: 101,
    name: "BABA Lovely Pop Strawberry",
    cat: "Lollipops",
    tab: "lollipops",
    image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png",
    gradient: "from-[#E11D48] via-[#B91C1C] to-[#7F1D1D]",
  },
  {
    id: 102,
    name: "DJ Cremo Biscuits",
    cat: "Biscuits",
    tab: "biscuits",
    image: "/transparent/DJ CREMO COMBINE.png",
    gradient: "from-[#22C55E] via-[#15803D] to-[#14532D]",
  },
  {
    id: 104,
    name: "DJ Choco Eclairs Jar",
    cat: "Candies & Toffees",
    tab: "chocolates",
    image: "/transparent/DJ Choco Eclairs Jar Markup.png",
    gradient: "from-[#EC4899] via-[#BE185D] to-[#831843]",
  },
  {
    id: 103,
    name: "DJ Conico Chocolate",
    cat: "Chocolates",
    tab: "chocolates",
    image: "/transparent/DJ Conico Chocolate.png",
    gradient: "from-[#3B82F6] via-[#1D4ED8] to-[#1E3A8A]",
  },
  {
    id: 105,
    name: "DJ American Biscuits",
    cat: "Biscuits",
    tab: "biscuits",
    image: "/transparent/DJ American Biscuits Markup Combine.png",
    gradient: "from-[#EF4444] via-[#B91C1C] to-[#7F1D1D]",
  },
  {
    id: 106,
    name: "DJ Butter Cookies",
    cat: "Biscuits",
    tab: "biscuits",
    image: "/transparent/DJ BUTTER COOKIES.png",
    gradient: "from-[#F59E0B] via-[#B45309] to-[#78350F]",
  },
  {
    id: 107,
    name: "DJ Cocovibe Chocolate",
    cat: "Chocolates",
    tab: "chocolates",
    image: "/transparent/DJ Cocovibe Markup.png",
    gradient: "from-[#EA580C] via-[#C2410C] to-[#7C2D12]",
  },
  {
    id: 108,
    name: "BABA Lovely Blueberry",
    cat: "Lollipops",
    tab: "lollipops",
    image: "/transparent/BABA LOVELY POP BLUEBERRY MARKUP.png",
    gradient: "from-[#6366F1] via-[#4338CA] to-[#312E81]",
  },
];

const stats = [
  { val: "25+", label: "Export Nations", icon: Globe },
  { val: "100+", label: "Halal SKUs", icon: Package },
  { val: "10+", label: "Years Trading", icon: Award },
  { val: "99%", label: "On-Time Freight", icon: TrendingUp },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"all" | "lollipops" | "biscuits" | "chocolates">("all");
  const [containerType, setContainerType] = useState("40ft High Cube (FCL)");
  const [productMix, setProductMix] = useState("Assorted Mix (Lollipops + Biscuits + Toffees)");
  const [targetPort, setTargetPort] = useState("Port Jebel Ali, Dubai (UAE & GCC)");
  const [estimatedBoxes, setEstimatedBoxes] = useState("~2,600 Master Cartons");

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const handleContainerChange = (type: string) => {
    setContainerType(type);
    if (type.includes("20ft")) setEstimatedBoxes("~1,250 Master Cartons");
    else if (type.includes("40ft")) setEstimatedBoxes("~2,600 Master Cartons");
    else setEstimatedBoxes("~150 – 500 Cartons (LCL)");
  };

  const displayed = activeTab === "all" ? bestsellers : bestsellers.filter((p) => p.tab === activeTab);

  return (
    <div className="flex flex-col min-h-screen bg-[#04211B] text-white overflow-x-hidden">

      {/* ══════════════════════════════════════════════════════════
          HERO — CUTE, VIBRANT & PROFESSIONAL CONFECTIONERY HUB
      ══════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative min-h-[calc(100vh-100px)] flex items-center overflow-hidden bg-gradient-to-b from-[#04211B] via-[#073229] to-[#04211B]">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/5 w-[520px] h-[520px] rounded-full bg-[#FFD200]/10 blur-[140px]" />
          <div className="absolute bottom-1/4 left-1/6 w-[400px] h-[400px] rounded-full bg-[#10B981]/12 blur-[120px]" />
        </div>

        <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt=""
            fill
            className="object-cover object-center invert mix-blend-screen"
            sizes="100vw"
            priority
          />
        </div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column */}
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0A4035] border-2 border-[#FFD200]/50 text-[#FFD200] text-xs font-semibold uppercase tracking-[0.16em] mb-6 shadow-md"
              >
                <span className="w-2 h-2 rounded-full bg-[#FFD200] animate-pulse" />
                <span>AAIZA FOOD TRADING FZCO · DUBAI, UAE</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="dp-title text-5xl sm:text-6xl lg:text-[4.6rem] text-white uppercase leading-[0.95] mb-6"
              >
                SWEETNESS
                <br />
                <span className="text-[#FFD200]">TRADED GLOBALLY</span>
                <br />
                FROM DUBAI.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-lg font-medium"
              >
                Certified Halal lollipops, cream biscuits, eclairs &amp; crispy chocolate cones — packed in AAIZA master cartons and shipped in 20ft &amp; 40ft containers worldwide.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="flex flex-wrap gap-3.5 mb-10"
              >
                <Link
                  href="/products"
                  className="h-12 px-8 rounded-full bg-[#FFD200] hover:bg-[#F59E0B] text-[#04211B] font-bold text-xs sm:text-sm uppercase tracking-[0.14em] inline-flex items-center gap-2.5 transition-all shadow-[0_4px_0_#02120F] hover:-translate-y-0.5"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="h-12 px-8 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border-2 border-white/40 hover:border-[#FFD200] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all"
                >
                  <span>Partner With Us</span>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/15"
              >
                {stats.map((s, i) => (
                  <div key={i} className="bg-[#073229]/80 rounded-2xl p-3 border border-white/10">
                    <div className="dp-title-sm text-2xl sm:text-3xl text-[#FFD200] leading-none mb-1">
                      {s.val}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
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
                <div className="col-span-7 rounded-3xl overflow-hidden border-2 border-[#FFD200]/50 shadow-2xl bg-[#02120F] group">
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
                  <div className="px-4 py-3 bg-[#073229] border-t border-[#FFD200]/25 flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFD200]">
                        40FT FCL · Master Cartons
                      </div>
                      <div className="text-sm font-bold text-white leading-tight">
                        Conico Crispy Cones
                      </div>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#FFD200] text-[#04211B] flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="col-span-5 flex flex-col gap-3.5">
                  <div className="rounded-3xl overflow-hidden border-2 border-white/20 hover:border-[#FFD200]/60 transition-colors shadow-2xl bg-[#02120F] group">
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
                    <div className="px-3.5 py-2.5 bg-[#073229] border-t border-white/10">
                      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFD200]">
                        Wholesale Pouches
                      </div>
                      <div className="text-xs font-bold text-white">
                        BABA Lovely Pops
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-gradient-to-br from-[#FFD200] to-[#F59E0B] p-4 border-2 border-[#02120F] shadow-xl flex items-center justify-between gap-2 text-[#04211B]">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider block">
                        Certified Quality
                      </span>
                      <div className="heading-font text-lg leading-tight">
                        100% Halal Dubai Export
                      </div>
                    </div>
                    <ShieldCheck className="w-6 h-6 shrink-0" />
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          VIBRANT CONFECTIONERY MARQUEE
      ══════════════════════════════════════════════════════════ */}
      <div className="bg-[#FFD200] overflow-hidden py-3 border-y-2 border-[#02120F]">
        <div className="flex gap-10 animate-[marquee_26s_linear_infinite] whitespace-nowrap">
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
                className="text-[#04211B] font-bold text-xs uppercase tracking-[0.16em] shrink-0"
              >
                {item} &nbsp; ★
              </span>
            ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          FRESH FROM THE FACTORY — DANPAK-STYLE VIBRANT CARDS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 sm:py-24 bg-[#062922] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10">
            <h2 className="dp-title text-4xl sm:text-6xl text-white uppercase leading-[0.95] mb-3">
              FRESH FROM
              <br />
              <span className="text-[#FFD200]">THE FACTORY.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-medium max-w-md mx-auto mb-7">
              Fast-moving Halal additions crafted for our global AAIZA confectionery range.
            </p>

            {/* Cute Rounded Pill Tabs */}
            <div className="flex flex-wrap justify-center gap-2.5">
              {[
                { id: "all", label: "All Treats" },
                { id: "lollipops", label: "Lollipops" },
                { id: "biscuits", label: "Biscuits" },
                { id: "chocolates", label: "Chocolates & Eclairs" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border-2",
                    activeTab === tab.id
                      ? "bg-[#FFD200] text-[#04211B] border-[#02120F] shadow-[0_3px_0_#02120F]"
                      : "bg-[#04211B] text-white/80 border-white/20 hover:border-[#FFD200] hover:text-white"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {displayed.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  whileHover={{ y: -6 }}
                  className={cn(
                    "group relative rounded-[1.75rem] p-5 bg-gradient-to-b shadow-xl overflow-hidden flex flex-col justify-between min-h-[340px] border border-white/15",
                    item.gradient
                  )}
                >
                  {/* Floating Product Artwork */}
                  <div className="relative h-48 w-full my-auto flex items-center justify-center">
                    <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-108 drop-shadow-[0_18px_25px_rgba(0,0,0,0.45)]">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-2" sizes="230px" />
                    </div>
                  </div>

                  {/* Card Footer — Clean Danpak Layout */}
                  <div className="flex items-end justify-between gap-3 pt-3">
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-white/85 block">
                        {item.cat}
                      </span>
                      <h3 className="heading-font text-xl sm:text-2xl uppercase text-white leading-tight tracking-wide truncate">
                        {item.name}
                      </h3>
                    </div>

                    <Link
                      href={`/contact?items=${item.id}`}
                      className="w-11 h-11 rounded-full bg-[#FFD200] hover:bg-white text-[#04211B] flex items-center justify-center shrink-0 transition-all shadow-md group-hover:scale-110"
                      aria-label={`Inquire about ${item.name}`}
                    >
                      <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Progress Line + Pill CTA */}
          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="w-full max-w-3xl h-1 rounded-full bg-white/15 overflow-hidden">
              <div className="w-1/2 h-full bg-[#FFD200] rounded-full" />
            </div>
            <Link
              href="/products"
              className="px-8 py-2.5 rounded-full border-2 border-white/60 hover:border-[#FFD200] hover:bg-[#FFD200] text-white hover:text-[#04211B] font-bold text-xs uppercase tracking-[0.18em] transition-all"
            >
              All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          OUR TASTY TREATS — 4 VIBRANT COLLECTION CARDS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#04211B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="editorial-kicker text-[#FFD200] block mb-2">
                Curated Categories
              </span>
              <h2 className="dp-title text-4xl sm:text-5xl text-white uppercase">
                OUR TASTY <span className="text-[#FFD200]">COLLECTIONS</span>
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFD200] hover:text-white inline-flex items-center gap-2 transition-colors"
            >
              <span>Explore 100+ SKUs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {collections.map((col, i) => (
              <Link
                key={i}
                href="/products"
                className={cn(
                  "group rounded-[1.75rem] p-6 bg-gradient-to-br border border-white/15 hover:border-[#FFD200] transition-all duration-300 shadow-xl flex flex-col justify-between min-h-[320px]",
                  col.gradient
                )}
              >
                <div className="relative h-44 w-full mb-4 drop-shadow-[0_16px_22px_rgba(0,0,0,0.45)]">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-contain group-hover:scale-108 transition-transform duration-300"
                    sizes="240px"
                  />
                </div>
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-black/25 text-[#FFD200] text-[10px] font-bold uppercase tracking-wider mb-2">
                    {col.count}
                  </span>
                  <h3 className="heading-font text-2xl uppercase text-white leading-tight mb-1">
                    {col.title}
                  </h3>
                  <p className="text-xs text-white/85 font-medium">{col.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          REAL CONTAINER LOADING & MASTER CARTONS
      ══════════════════════════════════════════════════════════ */}
      <section className="py-16 sm:py-20 bg-[#062922] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="editorial-kicker text-[#FFD200] block mb-2">
                Export Packaging · Direct From Warehouse
              </span>
              <h2 className="dp-title text-3xl sm:text-5xl text-white uppercase">
                AAIZA BRANDED <span className="text-[#FFD200]">CONTAINER LOADS</span>
              </h2>
            </div>
            <Link
              href="/export"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#FFD200] hover:text-white transition-colors"
            >
              <span>View Export Capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="group bg-[#08382E] rounded-[1.75rem] p-5 border-2 border-[#FFD200]/30 shadow-xl hover:border-[#FFD200] transition-all grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-[#02120F]">
                <Image
                  src="/export/aaiza-conico-container.jpg"
                  alt="AAIZA Conico Crispy Cone Container Load"
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 280px"
                />
              </div>
              <div className="sm:col-span-6 flex flex-col justify-between h-full py-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFD200] block mb-1.5">
                    Chocolate &amp; Crispy Cones
                  </span>
                  <h3 className="heading-font text-2xl sm:text-3xl uppercase text-white leading-tight mb-3">
                    Conico Crispy Cone Cartons
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-medium leading-relaxed mb-4">
                    Packed in AAIZA FOOD TRADING FZCO heavy-duty corrugated cartons for 20ft &amp; 40ft container shipping.
                  </p>
                  <div className="space-y-1.5 text-xs font-semibold text-white/90 mb-5">
                    <div>• 40FT HC: ~2,600 Master Cartons</div>
                    <div>• Display Jar + Export Box</div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#FFD200] hover:bg-white text-[#04211B] font-bold text-xs uppercase tracking-wider transition-colors shadow-[0_3px_0_#02120F]"
                >
                  <span>Request FCL Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="group bg-[#08382E] rounded-[1.75rem] p-5 border-2 border-[#FFD200]/30 shadow-xl hover:border-[#FFD200] transition-all grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-[#02120F]">
                <Image
                  src="/export/aaiza-lovelypop-container.jpg"
                  alt="AAIZA BABA Lovely Pops Container Load"
                  fill
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, 280px"
                />
              </div>
              <div className="sm:col-span-6 flex flex-col justify-between h-full py-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#FFD200] block mb-1.5">
                    Lollipops &amp; Bubblegum
                  </span>
                  <h3 className="heading-font text-2xl sm:text-3xl uppercase text-white leading-tight mb-3">
                    BABA Lovely Pops Cartons
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-medium leading-relaxed mb-4">
                    High-barrier wholesale pouches &amp; branded AAIZA export cartons tailored for GCC, African &amp; Asian retail.
                  </p>
                  <div className="space-y-1.5 text-xs font-semibold text-white/90 mb-5">
                    <div>• 100% Halal Certified Line</div>
                    <div>• Retail Pouch + Export Box</div>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#FFD200] hover:bg-white text-[#04211B] font-bold text-xs uppercase tracking-wider transition-colors shadow-[0_3px_0_#02120F]"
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
          CUTE BRAND MOMENTS & DUBAI HERITAGE
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#04211B] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="editorial-kicker text-[#FFD200] block mb-2">
                Crafted for Smiles · Dubai HQ
              </span>
              <h2 className="dp-title text-4xl sm:text-5xl text-white uppercase leading-[0.98] mb-5">
                LOVED BY <span className="text-[#FFD200]">GENERATIONS</span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                Headquartered at <strong className="text-[#FFD200]">Building A1, Dubai Digital Park, Dubai Silicon Oasis</strong>, AAIZA FOOD TRADING FZCO brings joyful candies, crunchy biscuits, and crispy chocolate cones from Jebel Ali Port to 25+ countries.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                {[
                  "100% Halal & ISO Verified Ingredients",
                  "Shelf-Ready Jars & Multilingual Pouches",
                  "Mixed Container Consolidation (FCL/LCL)",
                  "24h Direct WhatsApp Commercial Desk",
                ].map((txt, i) => (
                  <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#073229] border border-white/10 text-xs font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#FFD200] shrink-0" />
                    <span>{txt}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#FFD200] hover:bg-white text-[#04211B] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_3px_0_#02120F]"
              >
                <span>Our Dubai Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-6 grid grid-cols-3 gap-4">
              <div className="relative h-64 sm:h-72 rounded-[1.75rem] bg-gradient-to-b from-[#EC4899] to-[#831843] p-2 overflow-hidden border-2 border-white/20 shadow-xl group">
                <span className="relative z-10 inline-block bg-[#02120F]/80 text-[#FFD200] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  Crispy Cones
                </span>
                <Image src="/transparent/girl-conico.png" alt="Conico Treats" fill className="object-contain object-bottom scale-x-[-1] group-hover:scale-x-[-1.05] group-hover:scale-y-105 transition-transform duration-300" sizes="200px" />
              </div>

              <div className="relative h-64 sm:h-72 rounded-[1.75rem] bg-gradient-to-b from-[#F59E0B] to-[#92400E] p-2 overflow-hidden border-2 border-white/20 shadow-xl group">
                <span className="relative z-10 inline-block bg-[#02120F]/80 text-[#FFD200] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  Gum Pops
                </span>
                <Image src="/transparent/girl-gumpop.png" alt="Gum Pops" fill className="object-contain object-bottom group-hover:scale-105 transition-transform duration-300" sizes="200px" />
              </div>

              <div className="relative h-64 sm:h-72 rounded-[1.75rem] bg-gradient-to-b from-[#22C55E] to-[#14532D] p-2 overflow-hidden border-2 border-white/20 shadow-xl group">
                <span className="relative z-10 inline-block bg-[#02120F]/80 text-[#FFD200] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                  Tang-y Candy
                </span>
                <Image src="/transparent/boy-tangy.png" alt="Tang-y Candy" fill className="object-contain object-bottom group-hover:scale-105 transition-transform duration-300" sizes="200px" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          CONTAINER LOAD CONFIGURATOR
      ══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-[#062922]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="editorial-kicker text-[#FFD200] block mb-2">
                Become Our Partner
              </span>
              <h2 className="dp-title text-4xl sm:text-5xl text-white uppercase leading-[0.98] mb-5">
                CONTAINER <span className="text-[#FFD200]">CALCULATOR</span>
              </h2>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                Configure your 20ft, 40ft High Cube, or LCL shipment mix from Jebel Ali Port and get instant FOB / CIF pricing on WhatsApp.
              </p>
              <div className="relative h-36 w-full max-w-xs">
                <Image
                  src="/transparent/DJ American Biscuits Markup Combine.png"
                  alt="DJ American Biscuits"
                  fill
                  className="object-contain object-left"
                  sizes="280px"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#04211B] rounded-[1.75rem] p-6 sm:p-8 shadow-2xl border-2 border-[#FFD200]/40">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <h3 className="heading-font text-2xl text-white uppercase tracking-wide">
                    Custom Export Spec
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFD200] text-[#04211B] px-3 py-1 rounded-full">
                    Dubai Hub
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      label: "Container Size",
                      value: containerType,
                      opts: ["40ft High Cube (FCL)", "20ft Standard (FCL)", "LCL Mixed Pallets"],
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
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#FFD200] block mb-1.5">
                        {i + 1}. {field.label}
                      </label>
                      <div className="relative">
                        <select
                          value={field.value}
                          onChange={(e) => field.onChange(e.target.value)}
                          className="w-full h-11 px-4 rounded-xl bg-[#073229] border border-white/20 text-white font-semibold text-xs sm:text-sm appearance-none outline-none focus:ring-2 focus:ring-[#FFD200] cursor-pointer"
                        >
                          {field.opts.map((o) => (
                            <option key={o} className="bg-[#04211B] text-white">
                              {o}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#FFD200] absolute right-3.5 top-3.5 pointer-events-none" />
                      </div>
                    </div>
                  ))}

                  <div className="p-4 rounded-xl bg-[#073229] border border-[#FFD200]/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FFD200] block">
                        Est. Packing Volume
                      </span>
                      <span className="text-base font-bold text-white">{estimatedBoxes}</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFD200] text-[#04211B] px-3 py-1 rounded-full">
                      Halal Verified
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/971545897386?text=${encodeURIComponent(
                      `Hello AAIZA FOOD TRADING FZCO Dubai Trade Desk,\n• Container: ${containerType}\n• Assortment: ${productMix}\n• Destination: ${targetPort}\n• Est. Cartons: ${estimatedBoxes}\nPlease share FOB / CIF pricing.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 bg-[#FFD200] hover:bg-white text-[#04211B] font-bold uppercase tracking-wider text-xs sm:text-sm rounded-full flex items-center justify-center gap-2 transition-all shadow-[0_4px_0_#02120F]"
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

      <WorldMap />
      <Certificates />
    </div>
  );
}
