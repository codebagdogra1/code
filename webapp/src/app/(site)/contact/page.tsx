import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/site/ContactForm";
import { PhotoSplit } from "@/components/site/PhotoSplit";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { JsonLd } from "@/components/JsonLd";
import { getCourses } from "@/lib/content";
import { PHOTO } from "@/lib/maps-photos";
import { OG_IMAGE, breadcrumbSchema, orgRef, webPageSchema } from "@/lib/seo";
import {
  ADDRESS_LINES,
  AREAS_SERVED,
  EMAIL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  HOURS,
  HOURS_CLOSED,
  LANDMARKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SITE_CONTENT_UPDATED,
  directionsLink,
  whatsappLink,
} from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Contact CODE Computer Centre, Bagdogra: Map & Phone" },
  description: "Call or WhatsApp CODE on +91 96358 09537. Lokenath Nagar Road, near K1 Fitness Gym, Bagdogra, Siliguri. Open Mon–Sat, 11 AM–9 PM. Map and directions.",
  alternates: { canonical: "/contact" },
  openGraph: { ...OG_IMAGE, url: "/contact", title: "Contact CODE Bagdogra" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ course?: string }> }) {
  const [{ course }, courses] = await Promise.all([searchParams, getCourses()]);
  const names = courses.map((c) => c.name);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <JsonLd data={{ ...webPageSchema({ path: "/contact", name: "Contact CODE, Bagdogra", description: "Phone, WhatsApp, email, address, hours and directions.", dateModified: SITE_CONTENT_UPDATED, type: "ContactPage", image: PHOTO.frontDesk.src }), mainEntity: orgRef() }} />

      <PhotoSplit photo={PHOTO.frontDesk} priority position="50% 45%">
        <SectionHeading as="h1" title="Contact CODE computer centre, Bagdogra" lead="Ask about a course, fees, batch timings or directions. WhatsApp is fastest; the form reaches the same desk." />
      </PhotoSplit>

      <section className="bg-[var(--s-paper-2)]">
        <div className="s-container grid items-start gap-8 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* The form stays in view beside the longer column, on screens tall enough to show all of it. */}
          <div className="lg:[@media(min-height:48rem)]:sticky lg:[@media(min-height:48rem)]:top-24">
            <ContactForm courses={names} defaultCourse={course && names.includes(course) ? course : undefined} />
          </div>

          <div className="space-y-6">
            <div className="s-card overflow-hidden">
              <h2 className="px-6 pb-3 pt-6 text-2xl">Or reach us directly</h2>
              <ul>
                <Reach href={whatsappLink()} external icon={<WhatsAppIcon size={24} />} title="WhatsApp" value="Message us" note="Usually the fastest" />
                <Reach href={`tel:${PHONE_TEL}`} icon={<Line d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z" />} title="Phone" value={PHONE_DISPLAY} />
                <Reach href={`mailto:${EMAIL}`} icon={<Line d="M3 6h18v12H3zM3 7l9 7 9-7" />} title="Email" value={EMAIL} />
                <Reach icon={<Line d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />} title="Hours" value={HOURS} note={HOURS_CLOSED} />
              </ul>
            </div>

            <div className="s-card overflow-hidden">
              <iframe
                title="Map: CODE — Computer & Digital Excellence, Bagdogra"
                src={GOOGLE_MAPS_EMBED_URL}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-6">
                <h2 className="text-2xl">Visit the centre</h2>
                <address className="mt-3 text-lg not-italic leading-relaxed text-[var(--s-ink)]">
                  {ADDRESS_LINES.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <p className="mt-2">Look for K1 Fitness Gym on Lokenath Nagar Road; the centre is beside it.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={directionsLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--sm">
                    Route from where I am
                  </a>
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline s-btn--sm">
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="border-t border-[var(--s-line)] p-6">
                <h3 className="text-xl">How to reach CODE</h3>
                <ul className="mt-2 divide-y divide-[var(--s-line)]">
                  {LANDMARKS.map((l) => (
                    <li key={l.name}>
                      <a href={directionsLink(l.name)} target="_blank" rel="noopener noreferrer" className="group flex min-h-11 items-center justify-between gap-4 py-2">
                        <span className="underline-offset-4 group-hover:underline">From {l.name}</span>
                        <span className="shrink-0 font-semibold text-[var(--s-ink)]">{l.distance}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4">
                  Students reach us from {AREAS_SERVED.slice(0, -1).join(", ")} and {AREAS_SERVED[AREAS_SERVED.length - 1]} by bus, auto or bike.
                </p>
                <p className="mt-3">
                  Coming from Shibmandir, Medical, Matigara, Siliguri or Naxalbari?{" "}
                  <Link href="/areas" className="font-semibold text-[var(--s-ink)] underline decoration-[var(--s-accent)] decoration-2 underline-offset-4">
                    Route, travel time and batch advice for your area
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// One way to reach the desk. The whole row is the tap target.
function Reach({ href, external, icon, title, value, note }: { href?: string; external?: boolean; icon: React.ReactNode; title: string; value: string; note?: string }) {
  const row = (
    <>
      <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-[var(--s-sky)] text-[var(--s-ink)] transition-colors group-hover:bg-[var(--s-ink)] group-hover:text-white">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-[var(--s-muted)]">{title}</span>
        <span className="block break-words text-lg font-semibold leading-snug text-[var(--s-ink)]">{value}</span>
        {note && <span className="block text-sm text-[var(--s-muted)]">{note}</span>}
      </span>
    </>
  );
  const cls = "flex items-center gap-4 border-t border-[var(--s-line)] px-6 py-4";
  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group transition-colors hover:bg-[var(--s-paper-2)] ${cls}`}>
          {row}
        </a>
      ) : (
        <div className={cls}>{row}</div>
      )}
    </li>
  );
}

function Line({ d }: { d: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
