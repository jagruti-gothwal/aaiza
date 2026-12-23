"use client";
import { useState, Suspense } from "react";
import {
  Phone,
  Mail,
  Send,
  Building2,
  ArrowRight,
  Plus,
  Minus,
  ShieldCheck,
  Clock,
  Ship,
  ArrowUpRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { submitInquiry } from "@/app/actions";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { staticProductsFallback } from "@/lib/products";

function ContactForm() {
  const { t, isRTL } = useLanguage();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const searchParams = useSearchParams();
  const productIds = searchParams.get("items") || "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    formData.append("product_ids", productIds);

    const result = await submitInquiry(formData);

    if (!result.success) {
      console.error(result.error);
      setErrorMessage(result.error || "Unknown server error");
      setStatus("error");
    } else {
      setStatus("success");
    }
  };

  return (
    <div className="relative">
      {status === "success" ? (
        <div className="bg-[#082E26] p-8 rounded-2xl border border-[#D4A94E]/60 text-center shadow-2xl">
          <div className="w-12 h-12 bg-[#D4A94E] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Send className="w-5 h-5 text-[#041814]" strokeWidth={2} />
          </div>
          <h3 className="text-3xl font-semibold text-white mb-2 heading-font">
            {t("contactSuccessTitle")}
          </h3>
          <p className="text-[#B8C9C3] font-medium text-xs sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed">
            {t("contactSuccessDesc")}
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-6 py-3 bg-[#D4A94E] hover:bg-[#C59B43] text-[#041814] rounded-md font-bold uppercase tracking-[0.16em] text-xs transition-all cursor-pointer"
          >
            {t("contactNewInquiry")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={cn("space-y-4", isRTL && "text-right")}>
          {status === "error" && (
            <div className="p-3 bg-red-950/60 border border-red-400/40 rounded-lg text-red-200 text-xs font-bold text-center">
              {t("contactErrorTitle") || "Submission failed"}: {errorMessage}
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="ml-3 underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {productIds && (
            <div className="p-4 bg-[#082E26] border border-[#C59B43]/40 rounded-xl text-xs font-bold flex items-center justify-between gap-3">
              <div className="flex flex-col flex-1">
                <span className="uppercase tracking-[0.18em] text-[10px] text-[#D4A94E] font-bold">
                  Attached Items ({productIds.split(",").filter(Boolean).length}):
                </span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {productIds.split(",").map((id) => {
                    if (!id) return null;
                    const product = staticProductsFallback.find((p) => String(p.id) === id);
                    return product ? (
                      <span
                        key={id}
                        className="px-2.5 py-1 bg-[#041814] border border-[#C59B43]/35 rounded text-[10px] text-white font-bold uppercase"
                      >
                        {product.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="name"
                className="block text-[10px] font-bold text-[#D4A94E] uppercase tracking-[0.18em] mb-1.5"
              >
                {t("contactLabelName")}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-[#082E26] border border-[#C59B43]/25 rounded-lg focus:ring-2 focus:ring-[#D4A94E]/35 focus:border-[#D4A94E] outline-none transition-all text-white placeholder:text-white/40 text-xs sm:text-sm font-medium"
                placeholder="Your name / Company"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-bold text-[#D4A94E] uppercase tracking-[0.18em] mb-1.5"
              >
                {t("contactLabelEmail")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-[#082E26] border border-[#C59B43]/25 rounded-lg focus:ring-2 focus:ring-[#D4A94E]/35 focus:border-[#D4A94E] outline-none transition-all text-white placeholder:text-white/40 text-xs sm:text-sm font-medium"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-[10px] font-bold text-[#D4A94E] uppercase tracking-[0.18em] mb-1.5"
            >
              {t("contactLabelPhone")}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full px-4 py-3 bg-[#082E26] border border-[#C59B43]/25 rounded-lg focus:ring-2 focus:ring-[#D4A94E]/35 focus:border-[#D4A94E] outline-none transition-all text-white placeholder:text-white/40 text-xs sm:text-sm font-medium"
              placeholder="+971 / International WhatsApp"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-[10px] font-bold text-[#D4A94E] uppercase tracking-[0.18em] mb-1.5"
            >
              {t("contactLabelMessage")}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#082E26] border border-[#C59B43]/25 rounded-lg focus:ring-2 focus:ring-[#D4A94E]/35 focus:border-[#D4A94E] outline-none transition-all text-white placeholder:text-white/40 text-xs sm:text-sm font-medium resize-none"
              placeholder="Container size (20ft / 40ft / LCL), destination port & target SKUs..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-[#D4A94E] hover:bg-[#C59B43] text-[#041814] py-3.5 rounded-lg font-bold uppercase tracking-[0.18em] text-xs transition-all shadow-lg flex justify-center items-center gap-2.5 disabled:opacity-75 cursor-pointer"
          >
            <span>{status === "submitting" ? t("contactSubmitting") : t("contactLabelSubmit")}</span>
            <ArrowRight className={cn("w-4 h-4", isRTL && "rotate-180")} />
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactUs() {
  const { t, isRTL } = useLanguage();
  const [openAccordion, setOpenAccordion] = useState<"specs" | "office" | null>("office");

  return (
    <div className="min-h-screen bg-[#041814] text-[#FAF8F3]" dir={isRTL ? "rtl" : "ltr"}>

      {/* =========================================================================
          SECTION 1: EXECUTIVE SPLIT TRADE DESK HERO
      ========================================================================= */}
      <section className="pt-10 md:pt-14 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left: Real Container Export Visual Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                <div className="relative aspect-[2/3] w-full">
                  <Image
                    src="/export/aaiza-lovelypop-container.jpg"
                    alt="AAIZA Food Trading FZCO BABA Lovely Pops Container Dispatch"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 50vw, 240px"
                    priority
                  />
                </div>
                <div className="px-3 py-2 border-t border-[#C59B43]/25 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E] bg-[#082E26]">
                  Lovely Pops FCL
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-xl bg-[#03130F]">
                <div className="relative aspect-[2/3] w-full">
                  <Image
                    src="/export/aaiza-conico-container.jpg"
                    alt="AAIZA Food Trading FZCO Conico Crispy Cone Container Dispatch"
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 50vw, 240px"
                    priority
                  />
                </div>
                <div className="px-3 py-2 border-t border-[#C59B43]/25 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E] bg-[#082E26]">
                  Conico Cartons
                </div>
              </div>
            </div>

            <div className="bg-[#082E26] rounded-xl p-4 border border-[#C59B43]/30 flex items-center justify-between gap-3 shadow-lg">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A94E] block">
                  AAIZA Food Trading FZCO · Dubai HQ
                </span>
                <span className="text-sm font-semibold text-white heading-font">
                  Direct Jebel Ali FCL / LCL Dispatch &amp; Private Label
                </span>
              </div>
              <Ship className="w-5 h-5 text-[#D4A94E] shrink-0" />
            </div>
          </div>

          {/* Right: Breadcrumb + Title + Form + Highlights + Accordions */}
          <div className="lg:col-span-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8C9C3] mb-3">
              <Link href="/" className="hover:text-white">HOME</Link> &nbsp;/&nbsp;{" "}
              <Link href="/products" className="hover:text-white">CATALOG</Link> &nbsp;/&nbsp;{" "}
              <span className="text-[#D4A94E]">BULK INQUIRY</span>
            </div>

            <h1 className="dp-title text-4xl sm:text-5xl lg:text-6xl text-white uppercase leading-[0.96] mb-3">
              {t("contactTitle1")}{" "}
              <span className="text-[#FFD200]">{t("contactTitle2")}</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#B8C9C3] font-medium leading-relaxed mb-6 max-w-xl">
              {t("contactSubtitle")} Request FOB or CIF container quotations directly from our Dubai headquarters.
            </p>

            {/* Inquiry Form */}
            <Suspense fallback={<div className="p-8 bg-[#082E26] rounded-xl animate-pulse h-[340px]" />}>
              <ContactForm />
            </Suspense>

            {/* 3 Executive Highlights */}
            <div className="grid grid-cols-3 gap-4 py-6 my-7 border-y border-white/12 text-center">
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#082E26] border border-[#C59B43]/30 flex items-center justify-center mb-2 text-[#D4A94E]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white">Export Ready</span>
                <span className="text-[10px] text-[#B8C9C3] font-medium">Certified Export</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#082E26] border border-[#C59B43]/30 flex items-center justify-center mb-2 text-[#D4A94E]">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white">24h Response</span>
                <span className="text-[10px] text-[#B8C9C3] font-medium">Dubai Trade Desk</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#082E26] border border-[#C59B43]/30 flex items-center justify-center mb-2 text-[#D4A94E]">
                  <Ship className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-white">Global Cargo</span>
                <span className="text-[10px] text-[#B8C9C3] font-medium">20ft / 40ft / LCL</span>
              </div>
            </div>

            {/* Expandable Accordion Rows */}
            <div className="divide-y divide-white/12 border-b border-white/12">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === "office" ? null : "office")}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                    DUBAI HEADQUARTERS &amp; DIRECT CHANNELS
                  </span>
                  {openAccordion === "office" ? (
                    <Minus className="w-4 h-4 text-[#D4A94E]" />
                  ) : (
                    <Plus className="w-4 h-4 text-white" />
                  )}
                </button>
                {openAccordion === "office" && (
                  <div className="pb-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-start gap-2.5 text-[#B8C9C3] font-medium">
                      <Building2 className="w-4 h-4 text-[#D4A94E] shrink-0 mt-0.5" />
                      <span>Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#B8C9C3] font-medium">
                      <Phone className="w-4 h-4 text-[#D4A94E] shrink-0" />
                      <a href="tel:+971545897386" dir="ltr" className="hover:text-white">
                        +971 54 589 7386
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#B8C9C3] font-medium">
                      <Mail className="w-4 h-4 text-[#D4A94E] shrink-0" />
                      <a
                        href="mailto:AAIZAFOODTRADING@GMAIL.COM"
                        className="hover:text-white underline underline-offset-4"
                      >
                        AAIZAFOODTRADING@GMAIL.COM
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#B8C9C3] font-medium">
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                      <a
                        href="https://wa.me/971545897386"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white underline underline-offset-4"
                      >
                        WhatsApp Commercial Desk
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === "specs" ? null : "specs")}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white">
                    EXPORT CONTAINER &amp; PACKING SPECIFICATIONS
                  </span>
                  {openAccordion === "specs" ? (
                    <Minus className="w-4 h-4 text-[#D4A94E]" />
                  ) : (
                    <Plus className="w-4 h-4 text-white" />
                  )}
                </button>
                {openAccordion === "specs" && (
                  <p className="pb-5 text-xs sm:text-sm text-[#B8C9C3] font-medium leading-relaxed">
                    We support 20ft Standard (~1,250 cartons), 40ft High Cube (~2,600 cartons), and LCL mixed pallets with complete export documentation, GCC bilingual labeling, and DP World Jebel Ali Port dispatch.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Champagne Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C59B43]/40 to-transparent" />
      </div>

      {/* =========================================================================
          SECTION 2: DIRECT TRADE SUPPORT CHANNELS
      ========================================================================= */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-12">
          <span className="editorial-kicker text-[#D4A94E] block mb-2">
            Direct Trade Support
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-white heading-font">
            Connect With Our <span className="italic text-[#D4A94E]">Export Desk</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Card 1: Dubai Office */}
          <div className="bg-[#082E26] rounded-2xl p-5 border border-[#C59B43]/30 shadow-xl flex flex-col justify-between">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#041814] mb-4 border border-white/10">
              <Image
                src="/dubai/dubai-burj-sketch.jpg"
                alt="Dubai Main Office"
                fill
                className="object-cover invert mix-blend-screen opacity-80"
                sizes="360px"
              />
              <span className="absolute top-3 left-3 bg-[#041814] border border-[#C59B43]/40 text-[#D4A94E] text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded">
                Dubai HQ
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white heading-font mb-1">
                Dubai Main Office
              </h3>
              <p className="text-xs text-[#B8C9C3] font-medium">
                Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE
              </p>
            </div>
          </div>

          {/* Card 2: WhatsApp Desk */}
          <a
            href="https://wa.me/971545897386"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-[#082E26] rounded-2xl p-5 border border-[#C59B43]/30 hover:border-[#D4A94E] shadow-xl transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#041814] mb-4 border border-white/10">
              <Image
                src="/contact/whatsapp-trade-desk.jpg"
                alt="WhatsApp Trade Desk"
                fill
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                sizes="360px"
              />
              <span className="absolute top-3 left-3 bg-[#25D366] text-white text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded shadow-xs">
                Instant Desk
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white heading-font group-hover:text-[#D4A94E] transition-colors mb-1">
                  WhatsApp Trade Desk
                </h3>
                <p className="text-xs text-[#B8C9C3] font-medium">
                  +971 54 589 7386 · Direct B2B Sales
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D4A94E]" />
            </div>
          </a>

          {/* Card 3: Export Catalog */}
          <Link
            href="/products"
            className="group bg-[#082E26] rounded-2xl p-5 border border-[#C59B43]/30 hover:border-[#D4A94E] shadow-xl transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#041814] mb-4 border border-white/10 p-3 grid grid-cols-2 grid-rows-2 gap-2">
              {[
                { src: "/transparent/BABA LOVELY POP STRAWBERRY MARKUP.png", alt: "Lollipops" },
                { src: "/transparent/DJ CREMO COMBINE.png", alt: "Biscuits" },
                { src: "/transparent/DJ Choco Eclairs Jar Markup.png", alt: "Eclairs" },
                { src: "/transparent/DJ Conico Chocolate.png", alt: "Cones" },
              ].map((prod) => (
                <div
                  key={prod.alt}
                  className="relative w-full h-full rounded-lg bg-white/[0.06] border border-white/10 overflow-hidden"
                >
                  <Image
                    src={prod.src}
                    alt={prod.alt}
                    fill
                    className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-500"
                    sizes="160px"
                  />
                </div>
              ))}
              <span className="absolute top-3 left-3 z-10 bg-[#D4A94E] text-[#041814] text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded shadow-xs">
                100+ SKUs
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-white heading-font group-hover:text-[#D4A94E] transition-colors mb-1">
                  Export Product Catalog
                </h3>
                <p className="text-xs text-[#B8C9C3] font-medium">
                  Lollipops, Biscuits, Eclairs &amp; Cones
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#D4A94E]" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
