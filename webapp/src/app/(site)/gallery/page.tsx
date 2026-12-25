import type { Metadata } from "next";
import { MediaGrid, type MediaItem } from "@/components/site/MediaGrid";
import { SectionHeading } from "@/components/site/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { getGallery } from "@/lib/content";
import { MAPS_MEDIA } from "@/lib/maps-photos";
import { OG_IMAGE, breadcrumbSchema, gallerySchema } from "@/lib/seo";
import { GOOGLE_MAPS_URL } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Photos & Videos of the Computer Lab",
  description: "Photos and videos of the classrooms, computer lab, classes and events at CODE, Bagdogra.",
  alternates: { canonical: "/gallery" },
  openGraph: { ...OG_IMAGE, url: "/gallery", title: "Gallery | CODE Bagdogra" },
};

export default async function GalleryPage() {
  const uploads = await getGallery();
  // Uploads from /admin/gallery first, then everything from the Google listing.
  const items: MediaItem[] = [
    ...uploads.map((g) => ({ src: g.url, width: g.width, height: g.height, alt: g.alt, caption: g.caption, unoptimized: true })),
    ...MAPS_MEDIA,
  ];
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])} />
      <JsonLd data={gallerySchema(items)} />
      <section>
        <div className="s-container flex flex-wrap items-end justify-between gap-6 pb-10 pt-14 sm:pt-20">
          <SectionHeading as="h1" title="Inside the centre" lead="The lab, the classes and the people. Tap any photo or video to see it full size." />
          <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline s-btn--sm">
            More on Google Maps
          </a>
        </div>
        <div className="px-2 pb-16 sm:px-4 sm:pb-24">
          <MediaGrid layout="masonry" items={items} />
        </div>
      </section>
    </>
  );
}
