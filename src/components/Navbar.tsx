"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, Globe, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();

  const languages = [
    { code: "EN", name: "English" },
    { code: "PT", name: "Portuguese" },
    { code: "FR", name: "French" },
    { code: "ES", name: "Spanish" },
    { code: "AR", name: "Arabic" },
  ];

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const navLinks = [
    { name: t("navHome"), href: "/" },
    { name: t("navAbout"), href: "/about" },
    { name: t("navProducts"), href: "/products" },
    { name: t("navExport"), href: "/export" },
    { name: t("navInquiry"), href: "/contact" },
  ];

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 inset-x-0 z-[5000] w-full">
      {/* Top Executive Trade Strip */}
      <div className="hidden md:block bg-[#020E0B] text-[#D4A94E] border-b border-[#C59B43]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-1.5 flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap">
          <div className="flex items-center gap-4 text-white/65 min-w-0 truncate">
            <span className="truncate">Dubai, UAE</span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="mailto:AAIZAFOODTRADING@GMAIL.COM"
              className="text-white/70 hover:text-[#D4A94E] transition-colors"
            >
              AAIZAFOODTRADING@GMAIL.COM
            </a>
            <span className="text-[#C59B43]/40">|</span>
            <a
              href="tel:+971545897386"
              className="text-white/80 hover:text-[#D4A94E] transition-colors"
            >
              +971 54 589 7386
            </a>
            <span className="text-[#C59B43]/40">|</span>
            <a
              href="https://wa.me/919913392198"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A94E] hover:text-white transition-colors"
            >
              WhatsApp: +91 99133 92198
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Emerald Navbar */}
      <div
        className={cn(
          "transition-all duration-300 w-full border-b",
          scrolled
            ? "bg-[#041814]/95 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)] border-[#C59B43]/25"
            : "bg-[#051F1A]/95 backdrop-blur-md border-white/10"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-[72px]">
            {/* Brand Lockup — Highlighted AAIZA Logo Image */}
            <Link href="/" className="flex items-center shrink-0 group">
              <div className="rounded-xl px-4 py-1.5 bg-[#FAF8F3] border-2 border-[#FFD200]/70 shadow-md transition-transform duration-300 group-hover:scale-[1.03] flex items-center justify-center">
                <Image
                  src="/aaiza-logo-v2.png"
                  alt="AAIZA Food Trading FZCO"
                  width={260}
                  height={172}
                  className="h-12 md:h-14 w-auto object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3.5 lg:px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-all rounded-md whitespace-nowrap",
                      isActive
                        ? "text-[#D4A94E] bg-white/[0.08]"
                        : "text-white/75 hover:text-white hover:bg-white/[0.05]"
                    )}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-[#D4A94E]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Utility Actions */}
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              {/* Language Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-md text-[11px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer border text-white/85 border-white/15 hover:bg-white/10 hover:text-white"
                >
                  <Globe className="w-3.5 h-3.5 text-[#D4A94E]" />
                  {language}
                  <ChevronDown className={cn("w-3 h-3 transition-transform", langOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute right-0 top-full mt-2 bg-[#082E26] rounded-xl border border-[#C59B43]/35 shadow-2xl overflow-hidden z-50 min-w-[152px]"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            setLanguage(lang.code as any);
                            setLangOpen(false);
                          }}
                          className={cn(
                            "w-full px-4 py-2.5 text-left text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer flex items-center justify-between",
                            language === lang.code
                              ? "bg-[#D4A94E] text-[#041814]"
                              : "text-white/80 hover:bg-white/10 hover:text-white"
                          )}
                        >
                          <span>{lang.name}</span>
                          <span
                            className={cn(
                              "text-[10px]",
                              language === lang.code ? "text-[#041814]" : "text-[#D4A94E]"
                            )}
                          >
                            {lang.code}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/contact"
                className="h-10 px-5 rounded-full font-bold text-[11px] uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-all whitespace-nowrap bg-[#FFD200] hover:bg-white text-[#04211B] shadow-[0_3px_0_#02120F]"
              >
                <span>{t("navQuote")}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-all cursor-pointer border text-white border-white/20 hover:bg-white/10"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#041814] border-t border-[#C59B43]/25 overflow-hidden shadow-2xl"
            >
              <div className="px-4 py-5 space-y-1.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.16em] transition-all",
                      pathname === link.href
                        ? "bg-[#D4A94E] text-[#041814]"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 mt-3 border-t border-white/10 space-y-2.5">
                  <div className="flex flex-wrap gap-1.5 px-2">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setIsOpen(false);
                        }}
                        className={cn(
                          "px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border cursor-pointer",
                          language === lang.code
                            ? "bg-[#D4A94E] text-[#041814] border-[#D4A94E]"
                            : "bg-white/5 text-white/75 border-white/15"
                        )}
                      >
                        {lang.code}
                      </button>
                    ))}
                  </div>
                  <div className="px-2 text-[11px] text-white/65 font-medium space-y-1">
                    <a href="mailto:AAIZAFOODTRADING@GMAIL.COM" className="block hover:text-[#D4A94E]">
                      AAIZAFOODTRADING@GMAIL.COM
                    </a>
                    <a href="tel:+971545897386" className="block hover:text-[#D4A94E]">
                      Tel: +971 54 589 7386
                    </a>
                    <a
                      href="https://wa.me/919913392198"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block hover:text-[#D4A94E]"
                    >
                      WhatsApp: +91 99133 92198
                    </a>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block mx-2 py-3 rounded-md bg-[#D4A94E] text-[#041814] text-center font-bold text-xs uppercase tracking-[0.18em]"
                  >
                    Request Trade Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
