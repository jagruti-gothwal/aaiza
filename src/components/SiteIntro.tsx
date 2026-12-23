"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

const LETTERS = ["A", "A", "I", "Z", "A"];

export default function SiteIntro() {
  const [phase, setPhase] = useState<"active" | "done">("active");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      if (reduced) {
        setPhase("done");
        return;
      }
    }

    const timer = window.setTimeout(() => {
      setPhase("done");
    }, 2250);

    return () => window.clearTimeout(timer);
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="aaiza-intro"
      aria-hidden="true"
    >
      <div className="aaiza-intro__glow" />
      <div className="aaiza-intro__inner flex flex-col items-center">
        <div className="mb-4 bg-[#FAF8F3] rounded-2xl px-4 py-2 border border-[#FFD200]/50 shadow-xl">
          <Image
            src="/aaiza-logo-v2.png"
            alt="AAIZA Food Trading FZCO"
            width={160}
            height={106}
            className="h-16 sm:h-20 w-auto object-contain"
            priority
          />
        </div>
        <div className="aaiza-word" aria-label="AAIZA">
          {LETTERS.map((letter, idx) => (
            <span
              key={idx}
              className="aaiza-word__l"
              style={
                {
                  "--n": idx,
                  "--tilt": idx % 2 === 0 ? "-3deg" : "3deg",
                } as React.CSSProperties
              }
            >
              {letter}
            </span>
          ))}
        </div>
        <p className="aaiza-intro__line">
          FOOD TRADING FZCO
        </p>
      </div>
    </div>
  );
}

