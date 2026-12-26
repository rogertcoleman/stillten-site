"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STUDIO_EMAIL = "hello@stillten.com";
const FALLBACK_POSTER = "/images/backyard-dusk.jpg";

export function StillTenStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Soft resting dusk glow centered gently behind the title
    const target = { mx: 50, my: 46, px: 0, py: 0 };
    const current = { mx: 50, my: 46, px: 0, py: 0 };
    let rafId = 0;

    const applyVars = () => {
      node.style.setProperty("--mx", `${current.mx.toFixed(2)}%`);
      node.style.setProperty("--my", `${current.my.toFixed(2)}%`);
      node.style.setProperty("--px", `${current.px.toFixed(2)}px`);
      node.style.setProperty("--py", `${current.py.toFixed(2)}px`);
    };

    const tick = () => {
      const ease = 0.06;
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
      target.px = (0.5 - nx) * 14;
      target.py = (0.5 - ny) * 10;
    };

    const handlePointerLeave = () => {
      target.mx = 50;
      target.my = 46;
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
      {/* Dual-mode atmospheric backdrop: drop-in /bg-loop.mp4 + animated MiniDV dusk fallback */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="parallax-backdrop absolute inset-0">
          {/* Animated handheld MiniDV fallback layer */}
          <div className="camcorder-drift absolute inset-[-4%]">
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center blur-[1.2px] saturate-[0.94] contrast-[1.03]"
            />
            {/* Barely perceptible chromatic aberration optical fringes */}
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              sizes="100vw"
              className="ca-red object-cover object-center"
            />
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              sizes="100vw"
              className="ca-cyan object-cover object-center"
            />
          </div>

          {/* Drop-in real footage loop (place file at public/bg-loop.mp4) */}
          {!videoFailed && (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={FALLBACK_POSTER}
              onCanPlay={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <source
                src="/bg-loop.mp4"
                type="video/mp4"
                onError={() => setVideoFailed(true)}
              />
            </video>
          )}
        </div>

        {/* Analog MiniDV scanlines + soft obsidian scrim keeping type razor-sharp */}
        <div className="minidv-scanlines absolute inset-0" />
        <div className="absolute inset-0 bg-[rgba(10,10,11,0.58)]" />
        <div className="cinema-vignette absolute inset-0" />
        <div className="tungsten-spotlight absolute inset-0" />
      </div>

      {/* Top-left monospace frame marker */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pt-7 sm:pt-9">
        <div className="reveal-soft inline-flex items-center gap-3 text-[10.5px] sm:text-[11px] font-mono tracking-[0.28em] uppercase text-[#C8C3B9]/85">
          <span aria-hidden="true" className="h-px w-4 bg-[#C8A26A]/85" />
          <span>NY — STILL TEN</span>
        </div>
      </header>

      {/* Centered centerpiece */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 flex items-center justify-center py-10">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
          <h1 className="reveal-soft reveal-delay-1 font-condensed uppercase text-[clamp(3rem,6.8vw,5.4rem)] leading-[0.94] tracking-[0.28em] pl-[0.28em] font-medium text-[#F2EEE6]">
            Still Ten
          </h1>

          <div
            aria-hidden="true"
            className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 h-px w-12 bg-[#C8A26A]/75"
          />

          <p className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 font-serif text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.12] tracking-[-0.015em] font-light text-[#F2EEE6]">
            Backing the next frontier of theatrical talent.
          </p>

          <p className="reveal-soft reveal-delay-3 mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-relaxed tracking-[0.02em] text-[#C8C3B9] font-light">
            Independent film studio &amp; financier. New York.
          </p>

          {/* Single understated contact action: mailto + subtle click-to-copy */}
          <div className="reveal-soft reveal-delay-4 mt-9 sm:mt-11 inline-flex items-center justify-center gap-3.5 sm:gap-4">
            <a
              id="contact-email-link"
              href={`mailto:${STUDIO_EMAIL}`}
              onClick={() => {
                void copyEmailToClipboard();
              }}
              className="group inline-flex items-center gap-2 font-mono text-[13px] sm:text-[13.5px] tracking-[0.12em] text-[#F2EEE6] border-b border-[#F2EEE6]/35 hover:border-[#C8A26A] pb-1 transition-colors duration-300"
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
              className="h-3.5 w-px bg-[#F2EEE6]/20"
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
                  : "text-[#A6A198] hover:text-[#F2EEE6]"
              }`}
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Whisper-quiet centered single-line movie-poster billing-block footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 pb-6 sm:pb-8">
        <div className="border-t border-[#F2EEE6]/10 pt-5 flex items-center justify-center">
          <p className="font-condensed uppercase text-[9.5px] sm:text-[11.5px] tracking-[0.095em] sm:tracking-[0.28em] text-[#8A857C] whitespace-nowrap">
            © 2026 STILL TEN — ALL RIGHTS RESERVED — NEW YORK, NY
          </p>
        </div>
      </footer>
    </div>
  );
}
