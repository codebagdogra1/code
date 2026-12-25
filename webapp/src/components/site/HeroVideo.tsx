"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// The home page background: a silent loop of a real class. The still frame is
// server-rendered and paints first; the video is added afterwards and only when
// the visitor hasn't asked for reduced motion or data saving. Phones get a
// smaller upright crop. The pause button is required for looping motion (WCAG 2.2.2).
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pick = () => setSrc(window.matchMedia("(max-aspect-ratio: 1/1)").matches ? "/maps/hero-tall.mp4" : "/maps/hero-wide.mp4");
    // Let the page finish loading first so the video never competes with it.
    if (document.readyState === "complete") {
      pick();
      return;
    }
    window.addEventListener("load", pick, { once: true });
    return () => window.removeEventListener("load", pick);
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <>
      <div className="absolute inset-0" aria-hidden>
        <Image src="/maps/hero-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[80%_50%] md:object-center" />
        {src && (
          <video
            ref={ref}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            tabIndex={-1}
            onPlaying={() => {
              setReady(true);
              setPaused(false);
            }}
            onPause={() => setPaused(true)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <div className="s-hero-shade absolute inset-0" />
      </div>
      {ready && (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-lg bg-[var(--s-ink)]/60 text-white transition-colors hover:bg-[var(--s-ink)] sm:right-6 sm:top-6"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d={paused ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
          </svg>
        </button>
      )}
    </>
  );
}
