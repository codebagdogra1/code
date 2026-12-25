import Image from "next/image";
import Link from "next/link";
import type { MapsPhoto } from "@/lib/maps-photos";

// Four photos edge to edge under a line of text, linking through to the gallery.
export function PhotoStrip({ title, photos }: { title: string; photos: MapsPhoto[] }) {
  return (
    <section>
      <div className="s-container flex flex-wrap items-end justify-between gap-4 pb-8 pt-14 sm:pt-20">
        <h2 className="max-w-2xl text-2xl sm:text-3xl">{title}</h2>
        <Link href="/gallery" className="s-btn s-btn--outline s-btn--sm">
          Photos and videos
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-1 lg:grid-cols-4">
        {photos.slice(0, 4).map((p) => (
          <div key={p.src} className="relative aspect-[4/3] bg-[var(--s-paper-3)]">
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
