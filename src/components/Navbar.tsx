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

  const hasDarkHero =
    pathname === "/" ||
    pathname === "/products" ||
    pathname === "/export" ||
    pathname === "/about";

  if (pathname?.startsWith("/admin")) return null;

  const isLightHeader = scrolled || !hasDarkHero;

  return (
    <header className="sticky top-0 inset-x-0 z-[5000] w-full">
      {/* Top Executive Trade Strip — in normal flow so it never overlaps navbar */}
      <div className="hidden md:block bg-[#051F1A] text-[#D4A94E] border-b border-[#C59B43]/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-1.5 flex items-center justify-between gap-4 text-[10px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap">
          <div className="flex items-center gap-4 text-white/65 min-w-0 truncate">
            <span className="truncate">Building A1, Dubai Digital Park · Dubai Silicon Oasis, UAE</span>
            <span className="hidden lg:inline text-[#C59B43]">•</span>
            <span className="hidden lg:inline text-[#D4A94E]">100% Halal Certified Global Export</span>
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
              href="https://wa.me/971545897386"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D4A94E] hover:text-white transition-colors"
            >
              +971 54 589 7386
            </a>
          </div>
        </div>
      </div>

      {/* Main Architectural Navbar */}
      <div
        className={cn(
          "transition-all duration-300 w-full",
          isLightHeader
            ? "bg-[#FAF8F3]/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(8,46,38,0.06)] border-b border-[#082E26]/10"
            : "bg-[#082E26] border-b border-white/10"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16 md:h-[70px]">
            {/* Brand Lockup */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group">
              <div className="rounded-lg bg-white px-2.5 py-1 shadow-xs border border-[#C59B43]/25 transition-transform duration-300 group-hover:scale-[1.02]">
                <Image
                  src="/aaiza-logo.jpg"
                  alt="AAIZA Food Trading FZCO"
                  width={120}
                  height={48}
                  className="h-9 w-auto object-contain mix-blend-multiply"
                  priority
                />
              </div>
              <div className="hidden xl:block">
                <div
                  className={cn(
                    "heading-font text-lg font-semibold leading-none tracking-tight transition-colors",
                    isLightHeader ? "text-[#082E26]" : "text-white"
                  )}
                >
                  AAIZA
                </div>
                <div
                  className={cn(
                    "text-[9px] font-bold uppercase tracking-[0.26em] mt-0.5 transition-colors",
                    isLightHeader ? "text-[#B8862D]" : "text-[#D4A94E]"
                  )}
                >
                  Food Trading FZCO
                </div>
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
                        ? isLightHeader
                          ? "text-[#082E26] bg-[#F1EBE0]"
                          : "text-[#D4A94E] bg-white/10"
                        : isLightHeader
                        ? "text-[#4A5D58] hover:text-[#082E26] hover:bg-[#F1EBE0]/60"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    )}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-1 left-3.5 right-3.5 h-[1.5px] bg-[#C59B43]" />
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
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-2 rounded-md text-[11px] font-bold uppercase tracking-[0.14em] transition-all cursor-pointer border",
                    isLightHeader
                      ? "text-[#082E26] border-[#082E26]/12 hover:bg-[#F1EBE0]"
                      : "text-white/85 border-white/15 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <Globe className="w-3.5 h-3.5 text-[#C59B43]" />
                  {language}
                  <ChevronDown className={cn("w-3 h-3 transition-transform", langOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      className="absolute right-0 top-full mt-2 bg-white rounded-xl border border-[#082E26]/12 shadow-xl overflow-hidden z-50 min-w-[148px]"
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
                              ? "bg-[#F1EBE0] text-[#082E26]"
                              : "text-[#4A5D58] hover:bg-[#FAF8F3] hover:text-[#082E26]"
                          )}
                        >
                          <span>{lang.name}</span>
                          <span className="text-[10px] text-[#C59B43]">{lang.code}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/contact"
                className={cn(
                  "h-10 px-4 lg:px-5 rounded-md font-bold text-[11px] uppercase tracking-[0.16em] inline-flex items-center gap-2 transition-all whitespace-nowrap",
                  isLightHeader
                    ? "bg-[#082E26] hover:bg-[#051F1A] text-[#FAF8F3] border border-[#082E26]"
                    : "bg-[#D4A94E] hover:bg-[#C59B43] text-[#051F1A]"
                )}
              >
                <span>Trade Quote</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "md:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-all cursor-pointer border",
                isLightHeader
                  ? "text-[#082E26] border-[#082E26]/15 hover:bg-[#F1EBE0]"
                  : "text-white border-white/20 hover:bg-white/10"
              )}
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
              className="md:hidden bg-[#FAF8F3] border-t border-[#082E26]/10 overflow-hidden shadow-xl"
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
                        ? "bg-[#082E26] text-[#D4A94E]"
                        : "text-[#0F1F1B] hover:bg-[#F1EBE0]"
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-4 mt-3 border-t border-[#082E26]/10 space-y-2.5">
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
                            ? "bg-[#082E26] text-[#D4A94E] border-[#082E26]"
                            : "bg-white text-[#4A5D58] border-[#082E26]/15"
                        )}
                      >
                        {lang.code}
                      </button>
                    ))}
                  </div>
                  <div className="px-2 text-[11px] text-[#4A5D58] font-medium space-y-1">
                    <a href="mailto:AAIZAFOODTRADING@GMAIL.COM" className="block hover:text-[#082E26]">
                      AAIZAFOODTRADING@GMAIL.COM
                    </a>
                    <a href="tel:+971545897386" className="block hover:text-[#082E26]">
                      +971 54 589 7386
                    </a>
                  </div>
                  <Link
                    href="/contact"
                    onClick={() => setIsOpen(false)}
                    className="block mx-2 py-3 rounded-md bg-[#082E26] text-[#FAF8F3] text-center font-bold text-xs uppercase tracking-[0.18em]"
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
