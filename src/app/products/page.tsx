"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  PackageSearch,
  X,
  Layers,
  ArrowRight,
  ArrowUpRight,
  Download,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

import { staticProductsFallback, resolveTransparentProductImage } from "@/lib/products";
import { useLanguage } from "@/context/LanguageContext";
import { fetchAllProducts } from "../admin/actions";
import WhatsAppIcon from "@/components/WhatsAppIcon";

interface ProductVariant {
  id: string;
  name: string;
  image: string;
}

interface ProductGroup {
  id: string;
  name: string;
  category: string;
  image: string;
  specs?: string;
  variants: ProductVariant[];
}

const groupProducts = (rawProducts: any[]) => {
  const groups: { [key: string]: ProductGroup } = {};
  const suffixes = [
    "BLUEBERRY",
    "GUAVA",
    "MANGO",
    "ORANGE",
    "STRAWBERRY ICECREAM",
    "STRAWBERRY",
    "WATERMELON",
    "Chocolate",
    "Strawberry",
    "Vanilla",
    "Orange",
    "Pineapple",
    "Mango",
    "Lemon",
    "Lychee",
    "Menthol",
    "Peanut",
    "Tamarind",
    "Pistachio",
    "Jar",
    "Pouch",
    "Combine",
    "wheat",
    "Toffee",
    "Lollipop",
    "Lollipops",
    "Bubblegum",
    "Milky",
    "Fruity",
  ];

  const normalizationMap: { [key: string]: string } = {
    Maravilha: "Maravila",
    "Creamy topper": "Creamy Topper",
  };

  rawProducts.forEach((p) => {
    const cleanImage = resolveTransparentProductImage(p.image);
    let baseName = p.name;
    Object.keys(normalizationMap).forEach((key) => {
      if (baseName.includes(key)) baseName = baseName.replace(key, normalizationMap[key]);
    });

    let flavor = "";
    const sortedSuffixes = [...suffixes].sort((a, b) => b.length - a.length);

    for (const suffix of sortedSuffixes) {
      const regex = new RegExp(`\\s+${suffix}$`, "i");
      if (regex.test(baseName)) {
        flavor = suffix;
        baseName = baseName.replace(regex, "").trim();
        break;
      }
    }

    if (!groups[baseName]) {
      groups[baseName] = { ...p, image: cleanImage, name: baseName, variants: [] };
    }

    if (flavor.toLowerCase() === "combine" || p.name.toLowerCase().includes("combine")) {
      groups[baseName].image = cleanImage;
    }

    groups[baseName].variants.push({
      id: p.id,
      name: flavor || "Original",
      image: cleanImage,
    });
  });
  return Object.values(groups);
};

export default function Products() {
  const { t, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  const [detailProduct, setDetailProduct] = useState<ProductGroup | null>(null);
  const [products, setProducts] = useState<ProductGroup[]>(() => groupProducts(staticProductsFallback));
  const [isLoading] = useState(false);
  const [activeImage, setActiveImage] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetchAllProducts();
        if (res.success && res.products && res.products.length > 0) {
          setProducts(groupProducts(res.products));
        }
      } catch (err) {
        console.error("Error loading products:", err);
      }
    };
    loadProducts();
  }, []);

  useEffect(() => {
    if (detailProduct) {
      setActiveImage(detailProduct.image);
    } else {
      setActiveImage(null);
    }
  }, [detailProduct]);

  const categories = [
    { id: "All", label: t("categoryAll"), image: "/transparent/DJ CREMO COMBINE.png" },
    { id: "Lollipops", label: t("categoryLollipops"), image: "/transparent/DJ Whistle Lollipops Markup.png" },
    { id: "Candies & Toffees", label: t("categoryCandies"), image: "/transparent/DJ Choco Eclairs Jar Markup.png" },
    { id: "Cookies & Biscuits", label: t("categoryBiscuits"), image: "/transparent/DJ American Biscuits Markup Combine.png" },
    { id: "Cookies", label: t("categoryCookies") || "Cookies", image: "/transparent/DJ BUTTER COOKIES.png" },
    { id: "Chocolates", label: t("categoryChocolates"), image: "/transparent/DJ Cocovibe Markup.png" },
  ];

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => {
          const cat = p.category?.toLowerCase() || "";
          const active = activeCategory.toLowerCase();

          if (active === "lollipops") return cat.includes("lollipop") || cat.includes("gum");
          if (active === "cookies") return cat === "cookies" || p.name?.toLowerCase().includes("cookie");
          if (active === "cookies & biscuits") return (cat.includes("biscuit") || cat.includes("wafer")) && !p.name?.toLowerCase().includes("cookie");
          if (active === "candies & toffees") return cat.includes("candy") || cat.includes("toffee");
          if (active === "chocolates") return cat.includes("chocolate");

          return cat === active;
        });

  const toggleProductSelection = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedProductIds((prev) =>
      prev.includes(id) ? prev.filter((pId) => pId !== id) : [...prev, id]
    );
  };

  const getTranslatedCategory = (catId: string) => {
    return categories.find((c) => c.id === catId)?.label || catId;
  };

  const getCardGradient = (cat: string, idx: number) => {
    const c = cat.toLowerCase();
    if (c.includes("lollipop") || c.includes("gum")) {
      const pal = [
        "from-[#E11D48] via-[#B91C1C] to-[#7F1D1D]",
        "from-[#EC4899] via-[#BE185D] to-[#831843]",
        "from-[#6366F1] via-[#4338CA] to-[#312E81]",
      ];
      return pal[idx % pal.length];
    }
    if (c.includes("biscuit") || c.includes("cookie") || c.includes("wafer")) {
      const pal = [
        "from-[#22C55E] via-[#15803D] to-[#14532D]",
        "from-[#F59E0B] via-[#B45309] to-[#78350F]",
        "from-[#EF4444] via-[#B91C1C] to-[#7F1D1D]",
      ];
      return pal[idx % pal.length];
    }
    if (c.includes("chocolate")) {
      return "from-[#3B82F6] via-[#1D4ED8] to-[#1E3A8A]";
    }
    const candyPal = [
      "from-[#EA580C] via-[#C2410C] to-[#7C2D12]",
      "from-[#EC4899] via-[#BE185D] to-[#831843]",
    ];
    return candyPal[idx % candyPal.length];
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#041814] text-[#FAF8F3]" dir={isRTL ? "rtl" : "ltr"}>

      {/* =========================================================================
          SECTION 1: DARK EMERALD CATALOG HERO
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
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] rounded-full bg-[#C59B43]/12 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white/[0.06] border border-[#C59B43]/35 text-[#D4A94E] text-[10px] font-bold uppercase tracking-[0.22em] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A94E]" />
                <span>AAIZA Dubai Export Catalog · Global Trade</span>
              </div>

              <h1 className="dp-title text-5xl sm:text-6xl lg:text-[4.5rem] text-white uppercase leading-[0.95] mb-5">
                {t("productsTitle1") || "OUR"}{" "}
                <span className="text-[#FFD200]">
                  {t("productsTitle2") || "CONFECTIONERY"}
                </span>{" "}
                RANGE
              </h1>

              <p className="text-sm sm:text-base text-[#B8C9C3] font-medium leading-relaxed max-w-xl mb-7">
                {t("productsHeaderDesc")} Packaged in counter jars, retail pouches, and AAIZA branded export master cartons for wholesale distribution worldwide.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#catalog-grid"
                  className="h-11 px-6 rounded-md bg-[#D4A94E] hover:bg-[#C59B43] text-[#041814] font-bold text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-all"
                >
                  <span>Browse SKUs</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href="/catalogue.pdf"
                  target="_blank"
                  className="h-11 px-6 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-[#C59B43]/35 text-white font-bold text-xs uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-all"
                >
                  <Download className="w-4 h-4 text-[#D4A94E]" />
                  <span>Download Catalog PDF</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                  <div className="relative aspect-[2/3] w-full">
                    <Image
                      src="/export/aaiza-conico-v2.jpg"
                      alt="AAIZA Conico Container Export"
                      fill
                      className="object-contain"
                      sizes="260px"
                      priority
                    />
                  </div>
                  <div className="px-3 py-2 border-t border-[#C59B43]/20 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E]">
                    Conico Cartons
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                  <div className="relative aspect-[2/3] w-full">
                    <Image
                      src="/export/aaiza-lovelypop-v2.jpg"
                      alt="AAIZA Lovely Pops Container Export"
                      fill
                      className="object-contain"
                      sizes="260px"
                      priority
                    />
                  </div>
                  <div className="px-3 py-2 border-t border-[#C59B43]/20 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E]">
                    Lovely Pops
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CATEGORY FILTERS & DARK EXPORT GRID
      ========================================================================= */}
      <div id="catalog-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-14 pb-24 relative z-10">
        <div className="text-center mb-10">
          <span className="editorial-kicker text-[#FFD200] block mb-2">
            Wholesale Selection
          </span>
          <h2 className="dp-title text-4xl sm:text-5xl text-white uppercase">
            EXPORT-READY <span className="text-[#FFD200]">PRODUCT LINES</span>
          </h2>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-9">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            const catCount =
              cat.id === "All"
                ? products.length
                : products.filter((p: ProductGroup) => {
                    const pCat = p.category?.toLowerCase() || "";
                    const cTerm = cat.id.toLowerCase();
                    if (cTerm === "lollipops") return pCat.includes("lollipop") || pCat.includes("gum");
                    if (cTerm === "cookies") return pCat === "cookies" || p.name?.toLowerCase().includes("cookie");
                    if (cTerm === "cookies & biscuits") return (pCat.includes("biscuit") || pCat.includes("wafer")) && !p.name?.toLowerCase().includes("cookie");
                    if (cTerm === "candies & toffees") return pCat.includes("candy") || pCat.includes("toffee");
                    if (cTerm === "chocolates") return pCat.includes("chocolate");
                    return pCat === cTerm;
                  }).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.12em] transition-all border cursor-pointer",
                  isActive
                    ? "bg-[#D4A94E] text-[#041814] border-[#D4A94E] shadow-md"
                    : "bg-[#082E26] text-white/85 border-[#C59B43]/25 hover:border-[#D4A94E]"
                )}
              >
                <div className="relative w-5 h-5 shrink-0">
                  <Image src={cat.image} alt={cat.label} fill className="object-contain" sizes="24px" />
                </div>
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "text-[10px] px-2 py-0.5 rounded font-bold",
                    isActive ? "bg-[#041814] text-[#D4A94E]" : "bg-[#041814]/80 text-[#D4A94E]"
                  )}
                >
                  {catCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bulk Selection Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-[#D4A94E]" />
            <span className="text-xs font-bold text-white uppercase tracking-[0.16em]">
              {filteredProducts.length} {t("navProducts") || "Products"} in {getTranslatedCategory(activeCategory)}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                const allIds = filteredProducts.map((p: any) => p.id);
                setSelectedProductIds((prev) => {
                  const newIds = [...prev];
                  allIds.forEach((id) => {
                    if (!newIds.includes(id)) newIds.push(id);
                  });
                  return newIds;
                });
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#082E26] border border-[#C59B43]/30 text-white font-bold text-[11px] uppercase tracking-[0.14em] hover:border-[#D4A94E] transition-all cursor-pointer"
            >
              <Check className="w-3.5 h-3.5 text-[#D4A94E]" />
              {t("productSelectAll") || "Select All"}
            </button>

            {selectedProductIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedProductIds([])}
                className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-red-950/60 border border-red-400/40 text-red-200 font-bold text-[11px] uppercase tracking-[0.14em] hover:bg-red-900/70 transition-all cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                {t("productClearAll") || "Clear All"}
              </button>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className="min-h-[400px]">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 space-y-4">
              <Loader2 className="w-10 h-10 text-[#D4A94E] animate-spin" />
              <p className="text-[#D4A94E] font-bold uppercase tracking-[0.2em] text-xs">
                {t("loadingProducts") || "Fetching Product Catalog..."}
              </p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product: ProductGroup, idx: number) => {
                const isSelected = product.variants.some((v: ProductVariant) =>
                  selectedProductIds.includes(v.id)
                );
                const cardGrad = getCardGradient(product.category || "", idx);
                return (
                  <motion.div
                    key={product.id}
                    layout
                    whileHover={{ y: -6 }}
                    className={cn(
                      "group relative bg-gradient-to-b border rounded-[1.75rem] p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between shadow-xl min-h-[330px]",
                      cardGrad,
                      isSelected
                        ? "border-[#FFD200] ring-3 ring-[#FFD200]/50"
                        : "border-white/15 hover:border-[#FFD200]/80"
                    )}
                    onClick={() => setDetailProduct(product)}
                  >
                    {product.variants && product.variants.length > 1 && (
                      <span className="absolute top-3.5 right-3.5 z-10 text-[10px] font-bold px-2.5 py-0.5 bg-black/40 text-[#FFD200] rounded-full border border-[#FFD200]/40 uppercase tracking-wider">
                        {product.variants.length} {t("navFlavors") || "Flavors"}
                      </span>
                    )}

                    <div className="relative h-48 w-full my-auto flex items-center justify-center">
                      <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-108 drop-shadow-[0_18px_24px_rgba(0,0,0,0.45)]">
                        <Image
                          src={product.image || "/aaiza-logo-v2.png"}
                          alt={product.name}
                          fill
                          className="object-contain p-1"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          priority={filteredProducts.indexOf(product) < 4}
                        />
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-2 pt-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-white/85 truncate mb-0.5">
                          {getTranslatedCategory(product.category)}
                        </p>
                        <h3 className="text-xl font-bold uppercase tracking-wide leading-tight truncate heading-font text-white">
                          {product.name}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => toggleProductSelection(e, product.id)}
                        className={cn(
                          "w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer shadow-md",
                          isSelected
                            ? "bg-white text-[#04211B] scale-110"
                            : "bg-[#FFD200] text-[#04211B] hover:bg-white hover:scale-110"
                        )}
                        aria-label="Select product for inquiry"
                      >
                        {isSelected ? <Check className="w-5 h-5" strokeWidth={2.5} /> : <ArrowRight className="w-5 h-5" strokeWidth={2.5} />}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24">
              <PackageSearch className="w-14 h-14 text-white/20 mx-auto mb-4" />
              <p className="text-[#B8C9C3] font-bold uppercase tracking-[0.18em] text-xs">
                No products found in this category.
              </p>
            </div>
          )}
        </div>

        {/* =========================================================================
            SECTION 3: "THE AAIZA QUALITY STANDARD"
        ========================================================================= */}
        <div className="mt-16 rounded-2xl bg-[#082E26] text-white border border-[#C59B43]/35 overflow-hidden shadow-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 relative aspect-[2/3] max-w-[260px] mx-auto w-full rounded-xl overflow-hidden border border-[#C59B43]/35 bg-[#03130F]">
              <Image
                src="/export/aaiza-conico-v2.jpg"
                alt="AAIZA Quality Standard Container Export"
                fill
                className="object-contain"
                sizes="260px"
              />
            </div>

            <div className="md:col-span-8">
              <span className="editorial-kicker text-[#D4A94E] block mb-2">
                Export Assurance
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-white heading-font mb-4">
                The <span className="italic text-[#D4A94E]">AAIZA</span> Quality Standard
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#B8C9C3] font-medium mb-7">
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4A94E] shrink-0" />
                  Quality-sourced confectionery crafted for global retail &amp; wholesale markets.
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4A94E] shrink-0" />
                  Direct FCL &amp; LCL container dispatch from Jebel Ali Port, Dubai to 15+ export nations.
                </li>
                <li className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4A94E] shrink-0" />
                  Climate-resilient master cartons keeping biscuits crisp and candies fresh worldwide.
                </li>
              </ul>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#D4A94E] text-[#041814] font-bold text-xs uppercase tracking-[0.18em] hover:bg-[#C59B43] transition-all"
              >
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {detailProduct && (
          <div className="fixed inset-0 z-[6000] flex items-center justify-center p-4 sm:p-6 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailProduct(null)}
              className="absolute inset-0 bg-[#020D0B]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative bg-[#082E26] w-full max-w-6xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden border border-[#C59B43]/40 text-white"
            >
              <button
                type="button"
                onClick={() => setDetailProduct(null)}
                className={cn(
                  "absolute top-5 z-[70] w-10 h-10 bg-[#041814] border border-[#C59B43]/40 rounded-lg flex items-center justify-center text-white hover:border-[#D4A94E] transition-all cursor-pointer",
                  isRTL ? "left-5" : "right-5"
                )}
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
                {/* Left Product Frame */}
                <div className="w-full md:w-[42%] bg-[#041814] p-8 sm:p-12 flex items-center justify-center relative shrink-0 min-h-[260px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeImage}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-56 md:h-80 relative"
                    >
                      <Image
                        src={activeImage || "/aaiza-logo-v2.png"}
                        alt={detailProduct.name}
                        fill
                        priority
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 45vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right Wrapper */}
                <div className="flex-1 flex flex-col md:flex-row bg-[#082E26] overflow-hidden">
                  <div
                    className={cn(
                      "w-full md:w-[62%] p-7 sm:p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10",
                      isRTL ? "text-right" : "text-left"
                    )}
                  >
                    <span className="inline-flex self-start items-center px-3 py-1 rounded bg-[#041814] border border-[#C59B43]/35 text-[#D4A94E] font-bold tracking-[0.2em] text-[10px] uppercase mb-4">
                      {getTranslatedCategory(detailProduct.category)}
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.02] heading-font mb-4">
                      {detailProduct.name}
                    </h2>
                    <div className="h-[2px] w-16 bg-[#D4A94E] mb-5" />
                    {detailProduct.specs && (
                      <div className="mb-6 p-3.5 rounded-xl bg-[#041814]/80 border border-[#C59B43]/30 text-xs text-[#FAF8F3]/90 font-medium leading-relaxed">
                        {detailProduct.specs}
                      </div>
                    )}

                    <div className="flex flex-col gap-3">
                      <Link
                        href={`https://wa.me/919913392198?text=${encodeURIComponent(
                          `Hello AAIZA FOOD TRADING FZCO, I am interested in ${detailProduct.name} (${detailProduct.variants.find((v) => v.id === detailProduct.id)?.name || "Original"}). Please share FOB/CIF pricing.`
                        )}`}
                        target="_blank"
                        className="h-12 rounded-lg font-bold uppercase tracking-[0.16em] text-xs transition-all flex items-center justify-center gap-3 bg-[#25D366] text-white hover:bg-[#1FB857]"
                      >
                        <WhatsAppIcon className="w-5 h-5" />
                        <span>Connect on WhatsApp</span>
                      </Link>

                      <button
                        type="button"
                        onClick={(e) => {
                          toggleProductSelection(e as any, detailProduct.id);
                          setDetailProduct(null);
                        }}
                        className={cn(
                          "h-12 rounded-lg font-bold uppercase tracking-[0.16em] text-xs transition-all flex items-center justify-center gap-2 cursor-pointer",
                          selectedProductIds.includes(detailProduct.id)
                            ? "bg-[#041814] text-[#D4A94E] border border-[#D4A94E]"
                            : "bg-[#D4A94E] text-[#041814] hover:bg-[#C59B43]"
                        )}
                      >
                        <span>
                          {selectedProductIds.includes(detailProduct.id)
                            ? t("productDeselect")
                            : t("productAddInquiry")}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Variants Sidebar */}
                  <div
                    className={cn(
                      "w-full md:w-[38%] flex flex-col p-6 md:overflow-y-auto custom-scrollbar bg-[#051F1A]",
                      isRTL && "md:order-first"
                    )}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-[10px] font-bold text-[#B8C9C3] uppercase tracking-[0.2em]">
                        Available Flavors
                      </p>
                      <span className="text-[10px] font-bold text-[#041814] bg-[#D4A94E] px-2.5 py-0.5 rounded">
                        {detailProduct.variants.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 md:grid-cols-2 gap-2.5">
                      {detailProduct.variants.map((v: ProductVariant, i: number) => {
                        const isVarSelected = activeImage === v.image || detailProduct.id === v.id;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => {
                              setActiveImage(v.image);
                              setDetailProduct({ ...detailProduct, id: v.id, image: v.image });
                            }}
                            className={cn(
                              "relative aspect-square w-full bg-white/[0.06] p-2 rounded-xl border transition-all overflow-hidden flex items-center justify-center cursor-pointer",
                              isVarSelected
                                ? "border-[#D4A94E] ring-2 ring-[#D4A94E]/35"
                                : "border-white/10 hover:border-[#C59B43]/60"
                            )}
                            title={v.name}
                          >
                            <Image src={v.image || "/aaiza-logo-v2.png"} fill className="object-contain p-1.5" alt={v.name} sizes="100px" />
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <p className="text-[9px] font-bold text-[#B8C9C3] uppercase tracking-[0.18em] mb-0.5">
                        Selected Variant
                      </p>
                      <p className="text-xs font-bold text-[#D4A94E] uppercase tracking-wider truncate">
                        {detailProduct.variants.find((v) => v.id === detailProduct.id)?.name || "Original"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Inquiry Floating Bar */}
      <AnimatePresence>
        {selectedProductIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 80 }}
            className="fixed bottom-7 left-0 right-0 z-[5000] flex justify-center px-4"
          >
            <div className="bg-[#082E26] rounded-xl shadow-2xl p-3 flex items-center gap-5 sm:gap-8 px-5 sm:px-7 border border-[#D4A94E]/60">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#D4A94E] text-[#041814] font-bold text-sm">
                  {selectedProductIds.length}
                </span>
                <span className="text-white font-bold text-xs tracking-[0.16em] uppercase hidden sm:block">
                  {t("productSelectedCount")}
                </span>
              </div>

              <Link
                href={`/contact?items=${selectedProductIds.join(",")}`}
                className="bg-[#D4A94E] text-[#041814] hover:bg-[#C59B43] px-6 h-10 flex items-center gap-2 rounded-lg font-bold uppercase text-xs tracking-[0.14em] transition-all"
              >
                <span>{t("productBulkInquiryBtn")}</span>
                <ArrowRight className={cn("w-4 h-4", isRTL && "rotate-180")} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
