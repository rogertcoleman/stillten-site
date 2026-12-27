"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STUDIO_EMAIL = "hello@stillten.com";
const FALLBACK_POSTER = "/images/camcorder-backyard.jpg";
const LOOP_VIDEO = "/images/bg-loop.mp4";

export function StillTenStage() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

    video.muted = true;
    video.defaultMuted = true;

    if (video.readyState >= 2) {
      Promise.resolve().then(() => setVideoReady(true));
    }

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled gracefully by poster/fallback still
      });
    }
  }, [videoFailed]);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Warm sunlit resting glow centered softly over the frame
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
      className="relative min-h-[100svh] md:h-[100svh] md:overflow-hidden bg-[#15110B] text-[#FAF6EE] flex flex-col justify-between"
    >
      {/* 2000s MiniDV camcorder viewfinder backdrop: live /images/bg-loop.mp4 + warm fallback still */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="parallax-backdrop absolute inset-0">
          {/* Gentle floating handheld camcorder fallback layer */}
          <div className="camcorder-drift absolute inset-[-4%]">
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
              className="object-cover object-center blur-[0.6px] saturate-[1.06] contrast-[1.02]"
            />
            {/* Warm chromatic aberration edge fringes */}
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              sizes="100vw"
              className="ca-warm object-cover object-center"
            />
            <Image
              src={FALLBACK_POSTER}
              alt=""
              fill
              sizes="100vw"
              className="ca-cool object-cover object-center"
            />
          </div>

          {/* Live looping silent video (public/images/bg-loop.mp4) */}
          {!videoFailed && (
            <video
              ref={videoRef}
              id="bg-loop-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster={FALLBACK_POSTER}
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onPlaying={() => setVideoReady(true)}
              onError={() => setVideoFailed(true)}
              className={`minidv-video absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                videoReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <source
                src={LOOP_VIDEO}
                type="video/mp4"
                onError={() => setVideoFailed(true)}
              />
            </video>
          )}
        </div>

        {/* Light CRT-style scanlines + gentle obsidian wash (0.35-0.48) + cursor sun glow */}
        <div className="minidv-scanlines absolute inset-0" />
        <div className="obsidian-wash absolute inset-0" />
        <div className="warm-sun-glow absolute inset-0" />
      </div>

      {/* Delicate 2000s camcorder viewfinder corner L-brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 sm:inset-6 z-10"
      >
        <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#FAF6EE]/35" />
        <span className="absolute top-0 right-0 w-5 h-5 border-t border-r border-[#FAF6EE]/35" />
        <span className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-[#FAF6EE]/35" />
        <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#FAF6EE]/35" />
      </div>

      {/* Top row: NY — STILL TEN marker + pixelated MiniDV REC & battery HUD */}
      <header className="relative z-10 w-full max-w-7xl mx-auto px-7 sm:px-11 md:px-14 pt-7 sm:pt-10 flex items-center justify-between gap-4">
        <div className="reveal-soft inline-flex items-center gap-2.5 sm:gap-3 text-[10px] sm:text-[11px] font-mono tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#FAF6EE]/90 hud-text-shadow whitespace-nowrap">
          <span aria-hidden="true" className="h-px w-3.5 sm:w-4 bg-[#F2D399]/90" />
          <span>NY — STILL TEN</span>
        </div>

        <div
          id="camcorder-rec-hud"
          aria-hidden="true"
          className="reveal-soft inline-flex items-center gap-2.5 sm:gap-3 font-camcorder text-[17px] sm:text-[19px] leading-none tracking-[0.14em] text-[#FAF6EE]/92 hud-text-shadow whitespace-nowrap"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="rec-dot inline-block w-2 h-2 rounded-full bg-[#E54D3D] shadow-[0_0_8px_rgba(229,77,61,0.75)]" />
            <span>REC</span>
          </span>
          {/* Retro pixelated battery indicator */}
          <svg
            width="24"
            height="12"
            viewBox="0 0 24 12"
            fill="none"
            className="shrink-0 drop-shadow-[0_1px_4px_rgba(14,10,5,0.65)]"
          >
            <rect
              x="0.75"
              y="1.25"
              width="19.5"
              height="9.5"
              stroke="#FAF6EE"
              strokeWidth="1.5"
            />
            <rect x="21" y="3.5" width="2.5" height="5" fill="#FAF6EE" />
            <rect x="3" y="3.5" width="4" height="5" fill="#FAF6EE" />
            <rect x="8.5" y="3.5" width="4" height="5" fill="#FAF6EE" />
            <rect x="14" y="3.5" width="4" height="5" fill="#FAF6EE" />
          </svg>
        </div>
      </header>

      {/* Centered centerpiece */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 flex items-center justify-center py-10">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center">
          <h1 className="reveal-soft reveal-delay-1 font-condensed uppercase text-[clamp(3rem,6.8vw,5.4rem)] leading-[0.94] tracking-[0.28em] pl-[0.28em] font-medium text-[#FAF6EE] cinema-text-shadow">
            Still Ten
          </h1>

          <div
            aria-hidden="true"
            className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 h-px w-12 bg-[#F2D399]/85 shadow-[0_1px_6px_rgba(14,10,5,0.45)]"
          />

          <p className="reveal-soft reveal-delay-2 mt-7 sm:mt-8 font-serif text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.12] tracking-[-0.015em] font-light text-[#FAF6EE] cinema-text-shadow">
            Backing the next frontier of theatrical talent.
          </p>

          <p className="reveal-soft reveal-delay-3 mt-4 sm:mt-5 text-[14.5px] sm:text-[16px] leading-relaxed tracking-[0.02em] text-[#F6F0E4]/92 font-light hud-text-shadow">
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
              className="group inline-flex items-center gap-2 font-mono text-[13px] sm:text-[13.5px] tracking-[0.12em] text-[#FAF6EE] border-b border-[#FAF6EE]/45 hover:border-[#F2D399] pb-1 transition-colors duration-300 hud-text-shadow"
            >
              <span>{STUDIO_EMAIL}</span>
              <span
                aria-hidden="true"
                className="text-[11px] text-[#F2D399] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </a>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-[#FAF6EE]/30"
            />

            <button
              id="copy-email-btn"
              type="button"
              onClick={() => {
                void copyEmailToClipboard();
              }}
              aria-label={`Copy ${STUDIO_EMAIL} to clipboard`}
              className={`cursor-pointer font-mono text-[10.5px] tracking-[0.22em] uppercase transition-colors duration-200 hud-text-shadow ${
                copied
                  ? "text-[#F7DBA3]"
                  : "text-[#FAF6EE]/80 hover:text-[#FAF6EE]"
              }`}
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom MiniDV telemetry bar + whisper-quiet single-line billing footer */}
      <footer className="relative z-10 w-full max-w-7xl mx-auto px-7 sm:px-11 md:px-14 pb-7 sm:pb-9">
        <div
          aria-hidden="true"
          className="mb-3 flex items-center justify-between text-[#FAF6EE]/85 hud-text-shadow"
        >
          <span className="font-camcorder text-[15px] sm:text-[16px] leading-none tracking-[0.16em] text-[#FAF6EE]/70">
            SP · DV
          </span>
          <span
            id="camcorder-timecode"
            className="font-camcorder text-[17px] sm:text-[19px] leading-none tracking-[0.14em] tabular-nums text-[#FAF6EE]/92"
          >
            00:10:10:00
          </span>
        </div>

        <div className="border-t border-[#FAF6EE]/20 pt-4 flex items-center justify-center">
          <p className="font-condensed uppercase text-[9.5px] sm:text-[11.5px] tracking-[0.095em] sm:tracking-[0.28em] text-[#FAF6EE]/78 whitespace-nowrap hud-text-shadow">
            © 2026 STILL TEN — ALL RIGHTS RESERVED — NEW YORK, NY
          </p>
        </div>
      </footer>
    </div>
  );
}
