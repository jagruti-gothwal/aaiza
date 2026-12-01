"use client";
import React from "react";
import Image from "next/image";

interface DubaiSkylineProps {
  variant?: "hero" | "card";
  className?: string;
}

export default function DubaiSkyline({ variant = "hero", className = "" }: DubaiSkylineProps) {
  if (variant === "hero") {
    return (
      <div className={`pointer-events-none select-none overflow-hidden ${className}`} aria-hidden="true">
        <div className="relative w-full h-full">
          <Image
            src="/dubai/dubai-burj-sketch.jpg"
            alt="Dubai Skyline Sketch"
            fill
            className="object-cover object-center invert mix-blend-screen opacity-15"
            sizes="100vw"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#FAF8F3] to-[#F1EBE0] border border-[#C59B43]/30 shadow-md p-3.5 ${className}`}
    >
      <div className="relative w-full overflow-hidden rounded-xl bg-white">
        <Image
          src="/dubai/dubai-museum-sketch.jpg"
          alt="Dubai Museum of the Future Architectural Sketch"
          width={1200}
          height={800}
          className="w-full h-auto object-contain mix-blend-multiply"
          sizes="(max-width: 1024px) 100vw, 480px"
        />
      </div>
      <div className="mt-3 flex items-center justify-between px-1.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#082E26]">
          Dubai Regional Trade Hub
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B8862D]">
          Jebel Ali Port Dispatch
        </span>
      </div>
    </div>
  );
}
