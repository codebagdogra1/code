"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type MediaItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string | null;
  video?: string;
  length?: string;
  /** Admin uploads are already resized, so they skip the image optimizer. */
  unoptimized?: boolean;
};

// Photos and videos with a full-screen viewer.
//  - mosaic:  one large tile and four small ones, edge to edge (home page)
//  - masonry: everything at its natural shape (gallery page)
// The viewer is a native <dialog>, so focus stays inside it, Escape closes it
// and focus returns to the tile that opened it.
export function MediaGrid({ items, layout }: { items: MediaItem[]; layout: "mosaic" | "masonry" }) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = active !== null;
  const item = open ? items[active] : null;

  useEffect(() => {
    if (!open) return;
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const step = (by: number) => setActive((i) => (i === null ? null : (i + by + items.length) % items.length));
  const mosaic = layout === "mosaic";

  return (
    <>
      <div className={mosaic ? "grid grid-cols-2 gap-1 lg:grid-cols-4" : "columns-1 gap-2 sm:columns-2 lg:columns-3"}>
        {items.map((m, i) => (
          <button
            key={m.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`${m.video ? "Play video" : "Open photo"}: ${m.caption ?? m.alt}`}
            className={`s-tile group relative block w-full overflow-hidden bg-[var(--s-paper-3)] text-left ${
              mosaic ? `aspect-[4/3] ${i === 0 ? "col-span-2 lg:row-span-2" : ""}` : "mb-2 break-inside-avoid rounded-md"
            }`}
          >
            <Image
              src={m.src}
              alt={m.alt}
              width={m.width}
              height={m.height}
              unoptimized={m.unoptimized}
              sizes={mosaic ? (i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw") : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
              className={mosaic ? "h-full w-full object-cover" : "h-auto w-full"}
            />
            {m.video && (
              <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-[var(--s-accent)] px-2.5 py-1 text-sm font-semibold text-white">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M6 3v18l15-9z" />
                </svg>
                {m.length ?? "Play"}
              </span>
            )}
            {m.caption && (
              <span className={`s-tile__caption absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-10 text-sm font-medium leading-snug text-white sm:px-4 sm:pb-3 ${mosaic && i === 0 ? "sm:text-lg" : ""}`}>{m.caption}</span>
            )}
          </button>
        ))}
      </div>

      {item && (
        <dialog
          ref={dialog}
          aria-label={item.caption ?? "Photo"}
          onClose={() => setActive(null)}
          onKeyDown={(e) => {
            if (e.target instanceof HTMLVideoElement) return; // arrows scrub the video
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const from = touchX.current;
            touchX.current = null;
            if (from === null) return;
            const dx = e.changedTouches[0].clientX - from;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
          }}
          className="s-viewer m-0 h-dvh max-h-none w-screen max-w-none bg-[var(--s-ink)] p-0 text-white"
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <p className="text-sm text-white/80" aria-live="polite">
                {active! + 1} of {items.length}
              </p>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} className="s-btn s-btn--ghost-light s-btn--sm">
                Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              {item.video ? (
                <video key={item.video} src={item.video} poster={item.src} controls autoPlay muted loop playsInline aria-label={item.alt} className="h-full w-full object-contain" />
              ) : (
                <Image key={item.src} src={item.src} alt={item.alt} fill unoptimized={item.unoptimized} sizes="100vw" className="object-contain" />
              )}
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
              <p className="text-base font-medium">{item.caption}</p>
              {items.length > 1 && (
                <div className="flex shrink-0 gap-2">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous" className="s-btn s-btn--ghost-light h-11 w-11 !p-0">
                    <Arrow d="m15 18-6-6 6-6" />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next" className="s-btn s-btn--ghost-light h-11 w-11 !p-0">
                    <Arrow d="m9 18 6-6-6-6" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}
