"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STUDIO_EMAIL = "hello@stillten.com";

export function StillTenStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Resting glow sits naturally over Frame #10 on the right third
    const target = { mx: 73, my: 48, px: 0, py: 0 };
    const current = { mx: 73, my: 48, px: 0, py: 0 };
    let rafId = 0;

    const applyVars = () => {
      node.style.setProperty("--mx", `${current.mx.toFixed(2)}%`);
      node.style.setProperty("--my", `${current.my.toFixed(2)}%`);
      node.style.setProperty("--px", `${current.px.toFixed(2)}px`);
      node.style.setProperty("--py", `${current.py.toFixed(2)}px`);
    };

    const tick = () => {
      const ease = 0.065;
      current.mx += (target.mx - current.mx) * ease;
      current.my += (target.my - current.my) * ease;
      current.px += (target.px - current.px) * ease;
      current.py += (target.py - current.py) * ease;
      applyVars();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const nx = event.clientX / window.innerWidth;
      const ny = event.clientY / window.innerHeight;
      target.mx = nx * 100;
      target.my = ny * 100;
      target.px = (0.5 - nx) * 18;
      target.py = (0.5 - ny) * 12;
    };

    const handlePointerLeave = () => {
      target.mx = 73;
      target.my = 48;
      target.px = 0;
      target.py = 0;
    };

    applyVars();
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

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
      ref={stageRef}
      id="stillten-stage"
      className="relative min-h-[100svh] md:h-[100svh] md:overflow-hidden bg-[#0A0A0B] text-[#F2EEE6] flex flex-col justify-between"
    >
      {/* Atmospheric 35mm contact sheet backdrop with gentle cursor parallax */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="parallax-backdrop absolute inset-0">
          <Image
            src="/images/still-ten-contact-sheet.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[76%_50%] md:object-[72%_50%] opacity-52 sm:opacity-68 md:opacity-78"
          />
        </div>

        {/* Multi-directional obsidian scrims preserving deep #0A0A0B negative space on the left & center */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/74 md:via-[#0A0A0B]/60 to-[#0A0A0B]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/12 to-[#0A0A0B]/62" />
        <div className="absolute inset-0 cinema-vignette" />
        <div className="absolute inset-0 tungsten-spotlight" />
      </div>

      {/* Top-left monospace frame marker */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pt-7 sm:pt-9">
        <div className="reveal-soft inline-flex items-center gap-3 text-[10.5px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-[#9E988E]">
          <span aria-hidden="true" className="h-px w-4 bg-[#C8A26A]/85" />
          <span>NY — STILL TEN</span>
        </div>
      </header>

      {/* Centerpiece */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 my-auto py-12">
        <div className="max-w-2xl">
          <h1 className="reveal-soft reveal-delay-1 font-condensed uppercase text-[clamp(2.9rem,6.6vw,5.25rem)] leading-[0.94] tracking-[0.26em] font-medium text-[#F2EEE6]">
            Still Ten
          </h1>

          <div
            aria-hidden="true"
            className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 h-px w-12 bg-[#C8A26A]/70"
          />

          <p className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 font-serif text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.12] tracking-[-0.015em] font-light text-[#F2EEE6]">
            Backing the next frontier of theatrical talent.
          </p>

          <p className="reveal-soft reveal-delay-3 mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-relaxed tracking-[0.02em] text-[#9E988E] font-light">
            Independent film studio &amp; financier. New York.
          </p>

          {/* Single understated contact action: mailto + subtle click-to-copy */}
          <div className="reveal-soft reveal-delay-4 mt-9 sm:mt-11 inline-flex items-center gap-3.5 sm:gap-4">
            <a
              id="contact-email-link"
              href={`mailto:${STUDIO_EMAIL}`}
              onClick={() => {
                void copyEmailToClipboard();
              }}
              className="group inline-flex items-center gap-2 font-mono text-[13px] sm:text-[13.5px] tracking-[0.12em] text-[#F2EEE6] border-b border-[#F2EEE6]/30 hover:border-[#C8A26A] pb-1 transition-colors duration-300"
            >
              <span>{STUDIO_EMAIL}</span>
              <span
                aria-hidden="true"
                className="text-[11px] text-[#C8A26A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[#F2EEE6]/16"
            />

            <button
              id="copy-email-btn"
              type="button"
              onClick={() => {
                void copyEmailToClipboard();
              }}
              aria-label={`Copy ${STUDIO_EMAIL} to clipboard`}
              className={`cursor-pointer font-mono text-[10.5px] tracking-[0.22em] uppercase transition-colors duration-200 ${
                copied
                  ? "text-[#C8A26A]"
                  : "text-[#6F6B64] hover:text-[#F2EEE6]"
              }`}
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Whisper-quiet single-line movie-poster billing-block footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pb-6 sm:pb-8">
        <div className="border-t border-[#F2EEE6]/8 pt-5 flex items-center justify-between">
          <p className="font-condensed uppercase text-[9.5px] sm:text-[11.5px] tracking-[0.095em] sm:tracking-[0.28em] text-[#6F6B64] whitespace-nowrap">
            © 2026 STILL TEN — ALL RIGHTS RESERVED — NEW YORK, NY
          </p>
        </div>
      </footer>
    </div>
  );
}
