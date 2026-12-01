"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const certificates = [
  { name: "HALAL", label: "100% Certified Export" },
  { name: "ISO 22000", label: "Food Safety Management" },
  { name: "HACCP", label: "Hazard Control Verified" },
  { name: "FIEO", label: "Export Council Member" },
  { name: "APEDA", label: "Agri & Processed Food" },
  { name: "GCC", label: "Gulf Customs Compliant" },
];

export default function Certificates() {
  const { t } = useLanguage();
  return (
    <section className="py-16 sm:py-20 bg-[#F1EBE0]/65 border-t border-[#082E26]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="editorial-kicker text-[#B8862D] block mb-2">
              {t("certTrust")}
            </span>
            <h3 className="text-3xl sm:text-5xl font-semibold text-[#082E26] heading-font leading-tight">
              {t("certRecognized")}{" "}
              <span className="italic text-[#B8862D]">{t("certCertified")}</span>
            </h3>
          </div>
          <p className="text-sm text-[#4A5D58] max-w-md font-medium leading-relaxed">
            Every container dispatched from Dubai carries complete Origin, Health, and Halal documentation for smooth customs clearance.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05, duration: 0.4 }}
              whileHover={{ y: -4 }}
              className={cn(
                "flex flex-col items-start justify-between p-5 rounded-xl border transition-all bg-white shadow-2xs hover:shadow-md",
                "border-[#082E26]/10 hover:border-[#C59B43]/60"
              )}
            >
              <div className="w-9 h-9 rounded-lg bg-[#FAF8F3] border border-[#C59B43]/25 flex items-center justify-center mb-4">
                <ShieldCheck className="w-4 h-4 text-[#082E26]" strokeWidth={2} />
              </div>
              <div>
                <div className="text-xl font-semibold text-[#082E26] heading-font leading-none mb-1">
                  {cert.name}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4A5D58]">
                  {cert.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
