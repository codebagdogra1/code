import Image from "next/image";
import type { MapsPhoto } from "@/lib/maps-photos";

// Half words, half photo. The words line up with the page container and the
// photo runs to the edge of the screen. Used for page headers and for the
// larger sections of the home page.
export function PhotoSplit({
  photo,
  side = "right",
  tone = "tint",
  priority = false,
  position,
  children,
}: {
  photo: MapsPhoto;
  /** Which side of a wide screen the photo sits on. On phones it follows the words. */
  side?: "left" | "right";
  tone?: "tint" | "white" | "ink";
  priority?: boolean;
  /** CSS object-position, when the subject isn't in the middle. */
  position?: string;
  children: React.ReactNode;
}) {
  const ground = { tint: "bg-[var(--s-paper-2)]", white: "bg-white", ink: "s-band text-white" }[tone];
  return (
    <section className={`${ground} lg:grid lg:grid-cols-2`}>
      <div className={`s-split-text relative isolate flex flex-col overflow-hidden justify-center py-12 sm:py-16 lg:py-20 ${side === "left" ? "s-split-text--right lg:order-2" : ""}`}>
        {tone === "ink" && <span aria-hidden className="s-ring -bottom-72 -right-60 w-[38rem] !opacity-[0.07]" />}
        {children}
      </div>
      <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[30rem]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
    </section>
  );
}
