"use client";

import React, { useEffect, useState } from "react";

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
      <div className="aaiza-intro__inner">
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
          SWEETNESS TRADED GLOBALLY · DUBAI
        </p>
      </div>
    </div>
  );
}

