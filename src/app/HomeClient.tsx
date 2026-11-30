"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Star,
  Send,
  ChevronDown,
  ShieldCheck,
  Ship,
  Award,
  Layers,
  Globe,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import Certificates from "@/components/Certificates";
import DubaiSkyline from "@/components/DubaiSkyline";

const WorldMap = dynamic(() => import("@/components/WorldMap"), {
  ssr: false,
  loading: () => (
    <div className="py-20 bg-[#FBF9F4] h-[420px] flex items-center justify-center text-slate-400 font-semibold">
      Loading Global Network...
    </div>
  ),
});

const bestsellers = [
  { id: 101, name: "BABA Lovely Pop Strawberry", category: "Lollipops", tab: "lollipops", image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png", format: "Counter Jar / Pouch" },
  { id: 102, name: "DJ Cremo Chocolate & Vanilla", category: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ CREMO COMBINE.png", format: "Display Carton" },
  { id: 103, name: "DJ Conico Chocolate Crunch", category: "Chocolates", tab: "chocolates", image: "/transparent/DJ Conico Chocolate.png", format: "Jar & Retail Pack" },
  { id: 104, name: "DJ Choco Eclairs Jar", category: "Candies & Toffees", tab: "chocolates", image: "/transparent/DJ Choco Eclairs Jar Markup.png", format: "Bulk Wholesale Jar" },
  { id: 105, name: "DJ American Biscuits", category: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ American Biscuits Markup Combine.png", format: "Export Master Case" },
  { id: 106, name: "DJ Butter Cookies", category: "Cookies & Wafers", tab: "biscuits", image: "/transparent/DJ BUTTER COOKIES.png", format: "Family Pack" },
  { id: 107, name: "DJ Cocovibe Milk Chocolate", category: "Chocolates", tab: "chocolates", image: "/transparent/DJ Cocovibe Markup.png", format: "Display Box" },
  { id: 108, name: "BABA Lovely Pop Blueberry", category: "Lollipops", tab: "lollipops", image: "/transparent/BABA LOVELY POP BLUEBERRY MARKUP.png", format: "Counter Jar / Pouch" },
];

export default function Home() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "lollipops" | "biscuits" | "chocolates">("all");
  const [containerType, setContainerType] = useState("40ft High Cube (FCL)");
  const [productMix, setProductMix] = useState("Assorted Mix (Lollipops + Biscuits + Toffees)");
  const [targetPort, setTargetPort] = useState("Port Jebel Ali, Dubai (UAE & GCC)");
  const [estimatedBoxes, setEstimatedBoxes] = useState("~2,600 Master Cartons");

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const handleContainerChange = (type: string) => {
    setContainerType(type);
    if (type.includes("20ft")) setEstimatedBoxes("~1,250 Master Cartons");
    else if (type.includes("40ft")) setEstimatedBoxes("~2,600 Master Cartons");
    else setEstimatedBoxes("~150 - 500 Cartons (LCL)");
  };

  const displayedProducts =
    activeTab === "all" ? bestsellers : bestsellers.filter((p) => p.tab === activeTab);

  return (
    <div className="flex flex-col min-h-screen bg-[#FBF9F4] font-sans text-[#11221E] overflow-x-hidden relative">

      {/* =========================================================================
          SECTION 1: LUXURY UAE CONFECTIONERY HERO (TAMARA + CASTILLO + SEFER STYLE)
      ========================================================================= */}
      <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-20 bg-gradient-to-br from-[#FBF9F4] via-[#FFFFFF] to-[#F3EDE2] border-b border-[#093A31]/10 overflow-hidden">
        {/* Subtle Architectural Dubai Burj Khalifa Watermark */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt="Dubai Skyline"
            fill
            className="object-cover object-bottom mix-blend-multiply"
            sizes="100vw"
            priority
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Editorial Headline & Direct Trade CTAs */}
            <div className="lg:col-span-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-white border border-[#B8862D]/35 text-[#093A31] text-[10px] font-bold uppercase tracking-[0.2em] mb-5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#B8862D]" />
                <span>AAIZA FOOD TRADING FZCO • DUBAI, UAE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold text-[#093A31] leading-[1.06] tracking-tight heading-font mb-5">
                Fine Confectionery,{" "}
                <span className="italic text-[#B8862D] font-extrabold">Traded Globally</span>{" "}
                from Dubai.
              </h1>

              <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-lg mb-7">
                A premier UAE confectionery trading house delivering certified Halal lollipops, cream biscuits, eclairs, and chocolates in 20ft &amp; 40ft container loads to distributors worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 mb-8">
                <Link
                  href="/products"
                  className="h-12 px-7 rounded-lg bg-[#093A31] hover:bg-[#062922] text-white font-bold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2.5 transition-all shadow-sm"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4 text-[#D4A94E]" />
                </Link>
                <Link
                  href="/contact"
                  className="h-12 px-7 rounded-lg bg-white hover:bg-[#F3EDE2] border border-[#093A31]/25 text-[#093A31] font-bold text-xs uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all"
                >
                  <span>Request Trade Quote</span>
                </Link>
              </div>

              {/* Clean Metrics Row */}
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#093A31]/10 max-w-md">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#093A31] heading-font">25+</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Export Nations</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#B8862D] heading-font">100+</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Halal SKUs</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-[#093A31] heading-font">20FT / 40HC</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Container Ready</div>
                </div>
              </div>
            </div>

            {/* Right Column: Luxury Framed Editorial Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 relative h-[330px] sm:h-[390px] rounded-t-full rounded-b-2xl bg-gradient-to-b from-[#093A31] to-[#0E5245] border-2 border-[#B8862D]/40 overflow-hidden shadow-lg">
                  <div className="absolute top-5 inset-x-0 text-center z-10">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A94E]">
                      Shelf-Ready Excellence
                    </span>
                  </div>
                  <Image
                    src="/transparent/girl-conico.png"
                    alt="AAIZA Confectionery Delight"
                    fill
                    className="object-contain object-bottom scale-x-[-1] pt-8"
                    sizes="(max-width: 768px) 60vw, 320px"
                    priority
                  />
                </div>

                <div className="col-span-5 flex flex-col gap-4">
                  <div className="relative h-[175px] sm:h-[205px] rounded-2xl bg-[#F3EDE2] border border-[#B8862D]/30 overflow-hidden shadow-2xs">
                    <Image
                      src="/transparent/boy-tangy.png"
                      alt="DJ Tang-y Tamarind Candy"
                      fill
                      className="object-contain object-bottom pt-2"
                      sizes="220px"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-white/95 text-[#093A31] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-[#B8862D]/30">
                      Tang-y Candy
                    </span>
                  </div>

                  <div className="relative h-[140px] sm:h-[168px] rounded-2xl bg-white border border-[#093A31]/15 p-3 flex flex-col justify-between shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B8862D]">Bestseller</span>
                      <Award className="w-4 h-4 text-[#093A31]" />
                    </div>
                    <div className="relative flex-1 my-1">
                      <Image
                        src="/transparent/DJ Choco Eclairs Jar Markup.png"
                        alt="DJ Choco Eclairs"
                        fill
                        className="object-contain"
                        sizes="180px"
                      />
                    </div>
                    <span className="text-[10px] font-bold text-[#093A31] text-center truncate">
                      Choco Eclairs &amp; Biscuits
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: BRAND HERITAGE / DUBAI STORY (TAMARA.AE INSPIRED)
      ========================================================================= */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#093A31]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <DubaiSkyline variant="card" />
            </div>

            <div className="lg:col-span-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8862D] block mb-2">
                OUR HERITAGE &amp; DUBAI PRESENCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#093A31] tracking-tight heading-font mb-4">
                Where Confectionery Craft Meets International Trade
              </h2>
              <p className="text-sm text-slate-600 font-medium leading-relaxed mb-6">
                Headquartered at <strong>Building A1, Dubai Digital Park, Dubai Silicon Oasis</strong>, AAIZA FOOD TRADING FZCO bridges world-class confectionery manufacturing with fast maritime corridors across the GCC, East &amp; West Africa, and South Asia. Every jar, pouch, and master carton is engineered for shelf appeal and climate resilience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-[#FBF9F4] border border-[#093A31]/10">
                  <ShieldCheck className="w-5 h-5 text-[#093A31] mb-2" />
                  <div className="text-xs font-bold text-[#093A31] mb-0.5">Halal &amp; ISO Quality</div>
                  <p className="text-[11px] text-slate-500">Verified food safety for GCC &amp; global customs.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FBF9F4] border border-[#093A31]/10">
                  <Layers className="w-5 h-5 text-[#B8862D] mb-2" />
                  <div className="text-xs font-bold text-[#093A31] mb-0.5">Shelf-Ready Packs</div>
                  <p className="text-[11px] text-slate-500">Multi-lingual labels, counter jars &amp; display boxes.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FBF9F4] border border-[#093A31]/10">
                  <Globe className="w-5 h-5 text-[#093A31] mb-2" />
                  <div className="text-xs font-bold text-[#093A31] mb-0.5">Mixed Containers</div>
                  <p className="text-[11px] text-slate-500">Combine lollipops, cookies &amp; candies in 1 load.</p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#093A31] hover:text-[#B8862D] border-b-2 border-[#B8862D] pb-1 transition-colors"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: CURATED PRODUCT COLLECTIONS (CASTILLO + SEFER GIDA INSPIRED)
      ========================================================================= */}
      <section className="py-14 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8862D] block mb-1.5">
              CURATED COLLECTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#093A31] tracking-tight heading-font">
              Four Signature Confectionery Lines
            </h2>
          </div>
          <Link
            href="/products"
            className="text-xs font-bold uppercase tracking-wider text-[#093A31] hover:text-[#B8862D] inline-flex items-center gap-1.5"
          >
            <span>Browse All 100+ SKUs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Lollipops & Bubblegum",
              sub: "BABA Lovely Pop, Whistle Pops & Gum Pops",
              image: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png",
              bg: "bg-white",
            },
            {
              title: "Cream Biscuits & Wafers",
              sub: "DJ Cremo, American Biscuits & Butter Cookies",
              image: "/transparent/DJ CREMO COMBINE.png",
              bg: "bg-[#F3EDE2]",
            },
            {
              title: "Candies & Toffees",
              sub: "Choco Eclairs, Milk Candy & Tang-y Tamarind",
              image: "/transparent/DJ Choco Eclairs Jar Markup.png",
              bg: "bg-white",
            },
            {
              title: "Chocolates & Cones",
              sub: "DJ Conico Crunch, Cocovibe & Maravila",
              image: "/transparent/DJ Conico Chocolate.png",
              bg: "bg-[#E9F2EF]",
            },
          ].map((col, idx) => (
            <Link
              key={idx}
              href="/products"
              className={cn(
                "group rounded-2xl p-5 border border-[#093A31]/12 hover:border-[#B8862D] transition-all flex flex-col justify-between shadow-2xs hover:shadow-md",
                col.bg
              )}
            >
              <div className="relative h-40 w-full mb-4">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  sizes="240px"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#093A31] heading-font leading-snug mb-1 group-hover:text-[#B8862D] transition-colors">
                  {col.title}
                </h3>
                <p className="text-xs text-slate-600 font-medium mb-3">{col.sub}</p>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#093A31]">
                  View Line <ArrowRight className="w-3 h-3 text-[#B8862D]" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: INTERACTIVE BESTSELLERS WITH CATEGORY TABS (SEFER GIDA STYLE)
      ========================================================================= */}
      <section className="py-14 bg-white border-y border-[#093A31]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-5">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8862D] block mb-1.5">
                EXPORT PORTFOLIO
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#093A31] tracking-tight heading-font">
                Fast-Moving Wholesale SKUs
              </h2>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Highlights" },
                { id: "lollipops", label: "Lollipops" },
                { id: "biscuits", label: "Biscuits & Cookies" },
                { id: "chocolates", label: "Chocolates & Eclairs" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border",
                    activeTab === tab.id
                      ? "bg-[#093A31] text-white border-[#093A31]"
                      : "bg-[#FBF9F4] text-slate-600 border-[#093A31]/12 hover:border-[#B8862D]"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {displayedProducts.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  whileHover={{ y: -4 }}
                  className="bg-[#FBF9F4] rounded-2xl p-4 border border-[#093A31]/10 hover:border-[#B8862D] transition-all flex flex-col justify-between group relative"
                >
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white hover:bg-[#F3EDE2] flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                    aria-label="Add to favorites"
                  >
                    <Heart className={cn("w-4 h-4 transition-colors", isFav ? "fill-[#B8862D] text-[#B8862D]" : "text-slate-400")} />
                  </button>

                  <div className="relative aspect-square w-full rounded-xl bg-white p-4 mb-3.5 flex items-center justify-center overflow-hidden border border-[#093A31]/5">
                    <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-1" sizes="220px" />
                    </div>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[#093A31] heading-font leading-snug truncate">
                        {item.name}
                      </h4>
                      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider truncate mt-0.5">
                        {item.category} • {item.format}
                      </p>
                      <div className="flex items-center gap-0.5 mt-1.5 text-[#B8862D]">
                        {[...Array(5)].map((_, sIdx) => (
                          <Star key={sIdx} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>

                    <Link
                      href={`/contact?items=${item.id}`}
                      className="w-9 h-9 rounded-lg bg-[#093A31] hover:bg-[#B8862D] text-white flex items-center justify-center shrink-0 transition-all"
                      aria-label={`Inquire about ${item.name}`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: PRIVATE LABEL & CONTAINER CONFIGURATOR (TAMARA + SEFER)
      ========================================================================= */}
      <section className="py-14 sm:py-16 bg-[#FBF9F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            <div className="lg:col-span-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-[#B8862D]/30 text-[#093A31] font-bold text-[10px] uppercase tracking-widest mb-3">
                <Ship className="w-3.5 h-3.5 text-[#B8862D]" />
                <span>Private Label &amp; Bulk Logistics</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#093A31] tracking-tight heading-font mb-3">
                Bespoke Export &amp;{" "}
                <span className="italic text-[#B8862D]">Container Calculator</span>
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-5">
                Whether you require custom private-label pouches or mixed 40ft High Cube shipments from Jebel Ali Port, configure your order below for an immediate quote.
              </p>

              <ul className="space-y-2.5 text-xs font-semibold text-[#093A31] mb-6">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                  <span>Custom OEM branding &amp; multi-lingual GCC / Africa packaging</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                  <span>Full Certificate of Origin, Halal &amp; Health Certificates</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B8862D] shrink-0" />
                  <span>Direct maritime dispatch via DP World Jebel Ali</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-[#093A31] rounded-2xl p-6 sm:p-8 text-white shadow-lg border border-[#B8862D]/30">
                <h3 className="text-xl font-bold heading-font mb-5 flex items-center justify-between">
                  <span>Custom Export Specification</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-md text-[#D4A94E]">
                    🇦🇪 Dubai Hub
                  </span>
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5 text-[#D4A94E]">
                      1. Container Size
                    </label>
                    <div className="relative">
                      <select
                        value={containerType}
                        onChange={(e) => handleContainerChange(e.target.value)}
                        className="w-full h-11 px-4 rounded-lg bg-white text-[#11221E] font-semibold text-xs appearance-none outline-none focus:ring-2 focus:ring-[#D4A94E] cursor-pointer"
                      >
                        <option value="40ft High Cube (FCL)">40ft High Cube Container (FCL - 2,600 Cartons)</option>
                        <option value="20ft Standard (FCL)">20ft Standard Container (FCL - 1,250 Cartons)</option>
                        <option value="LCL Mixed Pallets">Less than Container Load (LCL - Mixed Pallets)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5 text-[#D4A94E]">
                      2. Confectionery Assortment
                    </label>
                    <div className="relative">
                      <select
                        value={productMix}
                        onChange={(e) => setProductMix(e.target.value)}
                        className="w-full h-11 px-4 rounded-lg bg-white text-[#11221E] font-semibold text-xs appearance-none outline-none focus:ring-2 focus:ring-[#D4A94E] cursor-pointer"
                      >
                        <option>Assorted Mix (Lollipops + Biscuits + Toffees)</option>
                        <option>Lollipops &amp; Bubblegum Special Container</option>
                        <option>Cookies &amp; Crispy Cream Wafers Collection</option>
                        <option>Candies &amp; Eclairs Wholesale Pouch Load</option>
                        <option>Artisanal Chocolate Bars &amp; Confectionery</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-widest block mb-1.5 text-[#D4A94E]">
                      3. Destination Port
                    </label>
                    <div className="relative">
                      <select
                        value={targetPort}
                        onChange={(e) => setTargetPort(e.target.value)}
                        className="w-full h-11 px-4 rounded-lg bg-white text-[#11221E] font-semibold text-xs appearance-none outline-none focus:ring-2 focus:ring-[#D4A94E] cursor-pointer"
                      >
                        <option>Port Jebel Ali, Dubai (UAE &amp; GCC)</option>
                        <option>Port of Mombasa (Kenya / East Africa)</option>
                        <option>Port of Lagos / Apapa (Nigeria / West Africa)</option>
                        <option>Port of Tema (Ghana / West Africa)</option>
                        <option>Port of Durban (South Africa)</option>
                        <option>Port of Jeddah (Saudi Arabia / Red Sea)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white/10 border border-white/15 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4A94E] block">
                        Est. Packing Volume
                      </span>
                      <span className="text-base font-bold text-white">{estimatedBoxes}</span>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#D4A94E] text-[#093A31] px-3 py-1 rounded-md">
                      Halal Verified
                    </span>
                  </div>

                  <a
                    href={`https://wa.me/971545897386?text=${encodeURIComponent(
                      `Hello AAIZA FOOD TRADING FZCO Dubai Trade Desk, I built a custom export request:\n• Container: ${containerType}\n• Assortment: ${productMix}\n• Destination: ${targetPort}\n• Est. Cartons: ${estimatedBoxes}\nPlease share FOB / CIF pricing.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-12 bg-[#D4A94E] hover:bg-[#B8862D] text-[#093A31] hover:text-white rounded-lg font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all"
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

      {/* World Map Component */}
      <WorldMap />

      {/* Certificates Component */}
      <Certificates />

    </div>
  );
}
