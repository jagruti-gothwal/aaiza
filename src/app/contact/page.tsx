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
        <div className="bg-white p-8 rounded-2xl border border-[#C59B43] text-center shadow-sm">
          <div className="w-12 h-12 bg-[#082E26] rounded-xl flex items-center justify-center mx-auto mb-4">
            <Send className="w-5 h-5 text-[#D4A94E]" strokeWidth={2} />
          </div>
          <h3 className="text-3xl font-semibold text-[#082E26] mb-2 heading-font">
            {t("contactSuccessTitle")}
          </h3>
          <p className="text-[#4A5D58] font-medium text-xs sm:text-sm mb-6 max-w-sm mx-auto leading-relaxed">
            {t("contactSuccessDesc")}
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="px-6 py-3 bg-[#082E26] hover:bg-[#051F1A] text-white rounded-md font-bold uppercase tracking-[0.16em] text-xs transition-all cursor-pointer"
          >
            {t("contactNewInquiry")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={cn("space-y-4", isRTL && "text-right")}>
          {status === "error" && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-bold text-center">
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
            <div className="p-4 bg-white border border-[#C59B43]/40 rounded-xl text-xs font-bold flex items-center justify-between gap-3">
              <div className="flex flex-col flex-1">
                <span className="uppercase tracking-[0.18em] text-[10px] text-[#B8862D] font-bold">
                  Attached Items ({productIds.split(",").filter(Boolean).length}):
                </span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {productIds.split(",").map((id) => {
                    if (!id) return null;
                    const product = staticProductsFallback.find((p) => String(p.id) === id);
                    return product ? (
                      <span
                        key={id}
                        className="px-2.5 py-1 bg-[#F1EBE0] border border-[#C59B43]/30 rounded text-[10px] text-[#082E26] font-bold uppercase"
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
                className="block text-[10px] font-bold text-[#082E26] uppercase tracking-[0.18em] mb-1.5"
              >
                {t("contactLabelName")}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 bg-white border border-[#082E26]/15 rounded-lg focus:ring-2 focus:ring-[#C59B43]/30 focus:border-[#082E26] outline-none transition-all text-[#0F1F1B] text-xs sm:text-sm font-medium"
                placeholder="Your name / Company"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-bold text-[#082E26] uppercase tracking-[0.18em] mb-1.5"
              >
                {t("contactLabelEmail")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 bg-white border border-[#082E26]/15 rounded-lg focus:ring-2 focus:ring-[#C59B43]/30 focus:border-[#082E26] outline-none transition-all text-[#0F1F1B] text-xs sm:text-sm font-medium"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-[10px] font-bold text-[#082E26] uppercase tracking-[0.18em] mb-1.5"
            >
              {t("contactLabelPhone")}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              className="w-full px-4 py-3 bg-white border border-[#082E26]/15 rounded-lg focus:ring-2 focus:ring-[#C59B43]/30 focus:border-[#082E26] outline-none transition-all text-[#0F1F1B] text-xs sm:text-sm font-medium"
              placeholder="+971 / International WhatsApp"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-[10px] font-bold text-[#082E26] uppercase tracking-[0.18em] mb-1.5"
            >
              {t("contactLabelMessage")}
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="w-full px-4 py-3 bg-white border border-[#082E26]/15 rounded-lg focus:ring-2 focus:ring-[#C59B43]/30 focus:border-[#082E26] outline-none transition-all text-[#0F1F1B] text-xs sm:text-sm font-medium resize-none"
              placeholder="Container size (20ft / 40ft / LCL), destination port & target SKUs..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full bg-[#082E26] hover:bg-[#051F1A] text-[#FAF8F3] py-3.5 rounded-lg font-bold uppercase tracking-[0.18em] text-xs transition-all shadow-sm flex justify-center items-center gap-2.5 disabled:opacity-75 cursor-pointer"
          >
            <span>{status === "submitting" ? t("contactSubmitting") : t("contactLabelSubmit")}</span>
            <ArrowRight className={cn("w-4 h-4 text-[#D4A94E]", isRTL && "rotate-180")} />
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
    <div className="min-h-screen bg-[#FAF8F3] text-[#0F1F1B]" dir={isRTL ? "rtl" : "ltr"}>

      {/* =========================================================================
          SECTION 1: EXECUTIVE SPLIT TRADE DESK HERO
      ========================================================================= */}
      <section className="pt-10 md:pt-14 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left: Real Container Export Visual Showcase */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-lg bg-[#082E26]">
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
                <div className="px-3 py-2 border-t border-[#C59B43]/25 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E]">
                  Lovely Pops FCL
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-[#C59B43]/35 shadow-lg bg-[#082E26]">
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
                <div className="px-3 py-2 border-t border-[#C59B43]/25 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A94E]">
                  Conico Cartons
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#082E26]/10 flex items-center justify-between gap-3 shadow-2xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B8862D] block">
                  AAIZA Food Trading FZCO · Dubai HQ
                </span>
                <span className="text-sm font-semibold text-[#082E26] heading-font">
                  Direct Jebel Ali FCL / LCL Dispatch &amp; Private Label
                </span>
              </div>
              <Ship className="w-5 h-5 text-[#082E26] shrink-0" />
            </div>
          </div>

          {/* Right: Breadcrumb + Title + Form + Highlights + Accordions */}
          <div className="lg:col-span-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A5D58] mb-3">
              <Link href="/" className="hover:text-[#082E26]">HOME</Link> &nbsp;/&nbsp;{" "}
              <Link href="/products" className="hover:text-[#082E26]">CATALOG</Link> &nbsp;/&nbsp;{" "}
              <span className="text-[#B8862D]">BULK INQUIRY</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#082E26] leading-[1.02] heading-font mb-3">
              {t("contactTitle1")}{" "}
              <span className="italic text-[#B8862D]">{t("contactTitle2")}</span>
            </h1>

            <p className="text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed mb-6 max-w-xl">
              {t("contactSubtitle")} Request FOB or CIF container quotations directly from our Dubai headquarters.
            </p>

            {/* Inquiry Form */}
            <Suspense fallback={<div className="p-8 bg-white rounded-xl animate-pulse h-[340px]" />}>
              <ContactForm />
            </Suspense>

            {/* 3 Executive Highlights */}
            <div className="grid grid-cols-3 gap-4 py-6 my-7 border-y border-[#082E26]/12 text-center">
              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#F1EBE0] flex items-center justify-center mb-2 text-[#082E26]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#082E26]">100% Halal</span>
                <span className="text-[10px] text-[#4A5D58] font-medium">Certified Export</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#F1EBE0] flex items-center justify-center mb-2 text-[#B8862D]">
                  <Clock className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#082E26]">24h Response</span>
                <span className="text-[10px] text-[#4A5D58] font-medium">Dubai Trade Desk</span>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-9 h-9 rounded-lg bg-[#F1EBE0] flex items-center justify-center mb-2 text-[#082E26]">
                  <Ship className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#082E26]">Global Cargo</span>
                <span className="text-[10px] text-[#4A5D58] font-medium">20ft / 40ft / LCL</span>
              </div>
            </div>

            {/* Expandable Accordion Rows */}
            <div className="divide-y divide-[#082E26]/12 border-b border-[#082E26]/12">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === "office" ? null : "office")}
                  className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#082E26]">
                    DUBAI HEADQUARTERS &amp; DIRECT CHANNELS
                  </span>
                  {openAccordion === "office" ? (
                    <Minus className="w-4 h-4 text-[#B8862D]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#082E26]" />
                  )}
                </button>
                {openAccordion === "office" && (
                  <div className="pb-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-start gap-2.5 text-[#4A5D58] font-medium">
                      <Building2 className="w-4 h-4 text-[#B8862D] shrink-0 mt-0.5" />
                      <span>Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#4A5D58] font-medium">
                      <Phone className="w-4 h-4 text-[#B8862D] shrink-0" />
                      <a href="tel:+971545897386" dir="ltr" className="hover:text-[#082E26]">
                        +971 54 589 7386
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#4A5D58] font-medium">
                      <Mail className="w-4 h-4 text-[#B8862D] shrink-0" />
                      <a
                        href="mailto:AAIZAFOODTRADING@GMAIL.COM"
                        className="hover:text-[#082E26] underline underline-offset-4"
                      >
                        AAIZAFOODTRADING@GMAIL.COM
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5 text-[#4A5D58] font-medium">
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                      <a
                        href="https://wa.me/971545897386"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#082E26] underline underline-offset-4"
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
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#082E26]">
                    EXPORT CONTAINER &amp; PACKING SPECIFICATIONS
                  </span>
                  {openAccordion === "specs" ? (
                    <Minus className="w-4 h-4 text-[#B8862D]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#082E26]" />
                  )}
                </button>
                {openAccordion === "specs" && (
                  <p className="pb-5 text-xs sm:text-sm text-[#4A5D58] font-medium leading-relaxed">
                    We support 20ft Standard (~1,250 cartons), 40ft High Cube (~2,600 cartons), and LCL mixed pallets with full Halal certification, GCC bilingual labeling, and DP World Jebel Ali Port dispatch.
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
          <span className="editorial-kicker text-[#B8862D] block mb-2">
            Direct Trade Support
          </span>
          <h2 className="text-3xl sm:text-5xl font-semibold text-[#082E26] heading-font">
            Connect With Our <span className="italic text-[#B8862D]">Export Desk</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {/* Card 1: Dubai Office */}
          <div className="bg-white rounded-2xl p-5 border border-[#082E26]/10 shadow-2xs flex flex-col justify-between">
            <div className="relative aspect-[2/3] max-h-[320px] w-full rounded-xl overflow-hidden bg-[#FAF8F3] mb-4 border border-[#082E26]/5">
              <Image
                src="/dubai/dubai-burj-sketch.jpg"
                alt="Dubai Main Office"
                fill
                className="object-cover mix-blend-multiply"
                sizes="340px"
              />
              <span className="absolute top-3 left-3 bg-[#082E26] text-[#D4A94E] text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded">
                Dubai HQ
              </span>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[#082E26] heading-font mb-1">
                Dubai Main Office
              </h3>
              <p className="text-xs text-[#4A5D58] font-medium">
                Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE
              </p>
            </div>
          </div>

          {/* Card 2: WhatsApp Desk */}
          <a
            href="https://wa.me/971545897386"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white rounded-2xl p-5 border border-[#082E26]/10 hover:border-[#C59B43] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[2/3] max-h-[320px] w-full rounded-xl overflow-hidden bg-[#FAF8F3] mb-4">
              <Image
                src="/export/aaiza-lovelypop-container.jpg"
                alt="WhatsApp Trade Desk"
                fill
                className="object-contain group-hover:scale-[1.03] transition-transform duration-500"
                sizes="340px"
              />
              <span className="absolute top-3 left-3 bg-[#25D366] text-white text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded">
                Instant Desk
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-[#082E26] heading-font group-hover:text-[#B8862D] transition-colors mb-1">
                  WhatsApp Trade Desk
                </h3>
                <p className="text-xs text-[#4A5D58] font-medium">
                  +971 54 589 7386 · Direct B2B Sales
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#B8862D]" />
            </div>
          </a>

          {/* Card 3: Export Catalog */}
          <Link
            href="/products"
            className="group bg-white rounded-2xl p-5 border border-[#082E26]/10 hover:border-[#C59B43] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="relative aspect-[2/3] max-h-[320px] w-full rounded-xl overflow-hidden bg-[#FAF8F3] mb-4">
              <Image
                src="/export/aaiza-conico-container.jpg"
                alt="Full Export Catalog"
                fill
                className="object-contain group-hover:scale-[1.03] transition-transform duration-500"
                sizes="340px"
              />
              <span className="absolute top-3 left-3 bg-[#D4A94E] text-[#051F1A] text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded">
                100+ SKUs
              </span>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-[#082E26] heading-font group-hover:text-[#B8862D] transition-colors mb-1">
                  Export Product Catalog
                </h3>
                <p className="text-xs text-[#4A5D58] font-medium">
                  Lollipops, Biscuits, Eclairs &amp; Cones
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#B8862D]" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
