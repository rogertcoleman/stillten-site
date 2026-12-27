"use client";

import { useEffect, useRef, useState } from "react";

const SHOW_REEL: boolean = false;
const REEL_SRC = "/images/bg-loop.mp4";
const STUDIO_EMAIL = "hello@stillten.com";

export function StillTenStage() {
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = STUDIO_EMAIL;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
    }, 2200);
  };

  return (
    <div
      id="stillten-stage"
      className="relative min-h-[100svh] md:h-[100svh] bg-[#0B0B0C] text-[#EFECE6] flex flex-col"
    >
      {/* Dormant reel slot (public/images/bg-loop.mp4 kept untouched in repo) */}
      {SHOW_REEL && (
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center opacity-35"
          >
            <source src={REEL_SRC} type="video/mp4" />
          </video>
        </div>
      )}

      <div className="relative z-10 w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-11 md:px-16 md:py-14 lg:px-24">
        {/* Top bar */}
        <header className="flex items-baseline justify-between gap-6">
          <span className="font-sans text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-[#EFECE6]">
            STILL TEN
          </span>
          <span className="font-sans text-[13px] sm:text-[14px] font-normal text-[#EFECE6]/56">
            New York
          </span>
        </header>

        {/* Main band — asymmetric lower-left editorial anchor */}
        <main className="flex-1 flex flex-col justify-end pb-12 pt-20 sm:pb-16 sm:pt-24 md:pb-[13vh] md:pt-20">
          <div className="max-w-[680px]">
            <h1 className="font-serif font-normal text-[clamp(2rem,4.2vw,3.55rem)] leading-[1.16] tracking-[-0.015em] text-[#EFECE6] text-balance">
              Making theatrical films with the next generation of filmmakers.
            </h1>
            <p className="mt-5 sm:mt-6 font-serif font-normal text-[clamp(1.3rem,2.35vw,1.95rem)] leading-[1.3] tracking-[-0.01em] text-[#EFECE6]/60 text-balance">
              Backing the dream that started at ten.
            </p>
            <p className="mt-7 sm:mt-9 max-w-[540px] font-sans font-normal text-[14px] sm:text-[15px] leading-[1.6] text-[#EFECE6]/48 text-pretty">
              Equity-first, operator-led financing built on direct filmmaker
              alignment and shared upside with talent and crew.
            </p>
          </div>
        </main>

        {/* Single muted rule & bottom bar */}
        <footer className="border-t border-[rgba(239,236,230,0.14)] pt-4 sm:pt-6">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 sm:gap-4">
              <a
                id="contact-email-link"
                href={`mailto:${STUDIO_EMAIL}`}
                onClick={() => {
                  void copyEmailToClipboard();
                }}
                className="min-h-[44px] inline-flex items-center text-[14px] sm:text-[15px] font-normal text-[#EFECE6] underline decoration-[rgba(239,236,230,0.28)] underline-offset-[6px] hover:decoration-[#EFECE6] transition-colors"
              >
                {STUDIO_EMAIL}
              </a>

              <button
                id="copy-email-btn"
                type="button"
                onClick={() => {
                  void copyEmailToClipboard();
                }}
                aria-label={`Copy ${STUDIO_EMAIL} to clipboard`}
                className={`cursor-pointer min-h-[44px] px-2 -mx-2 inline-flex items-center text-[12px] sm:text-[13px] font-normal transition-colors ${
                  copied
                    ? "text-[#EFECE6]"
                    : "text-[#EFECE6]/48 hover:text-[#EFECE6]"
                }`}
              >
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <p className="text-[13px] sm:text-[14px] font-normal text-[#EFECE6]/48 tabular-nums whitespace-nowrap">
              © 2026
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
