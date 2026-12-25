import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CourseRows } from "@/components/site/CourseRows";
import { EventCard } from "@/components/site/EventCard";
import { Faq } from "@/components/site/Faq";
import { GoogleBadge } from "@/components/site/GoogleBadge";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { HeroVideo } from "@/components/site/HeroVideo";
import { MediaGrid, type MediaItem } from "@/components/site/MediaGrid";
import { PhotoSplit } from "@/components/site/PhotoSplit";
import { OfferCard } from "@/components/site/OfferCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { getActiveOffers, getCourses, getEvents, getGallery } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import { FAQ } from "@/lib/course-content";
import { GUIDES } from "@/lib/guides";
import { MAPS_MEDIA, PHOTO, TRACK_PHOTO, VIDEO } from "@/lib/maps-photos";
import { OG_IMAGE, courseListSchema, faqSchema, organizationSchema, webPageSchema } from "@/lib/seo";
import {
  ADDRESS_LINES,
  AREAS_SERVED,
  GOOGLE_MAPS_URL,
  GOOGLE_RATING,
  HOURS,
  LANDMARKS,
  LANGUAGES,
  PHONE_DISPLAY,
  ONE_LINER,
  PHONE_TEL,
  SITE_CONTENT_UPDATED,
  whatsappLink,
} from "@/lib/site";

// Prerendered and refreshed every 5 minutes; admin edits also revalidate on demand.
export const revalidate = 300;

export const metadata: Metadata = {
  // Absolute: the layout template would otherwise append a second "CODE Bagdogra".
  title: { absolute: "Computer Centre in Bagdogra, Siliguri | Courses at CODE" },
  description: `Computer training centre in Bagdogra, Siliguri: CCA, DCA, ADCA, web design, ecommerce, digital marketing and AI. Monthly fees. Rated ${GOOGLE_RATING} on Google.`,
  alternates: { canonical: "/" },
  openGraph: { ...OG_IMAGE, url: "/", title: "Computer Centre in Bagdogra, Siliguri | CODE" },
};

// The two decisions most visitors arrive with, then the skills they search for by name.
const HOME_GUIDES = [
  "which-computer-course-after-class-10-or-12",
  "dca-vs-adca",
  "how-to-choose-a-computer-institute-in-bagdogra",
  "learn-coding-python-c-siliguri-bagdogra",
  "excel-skills-for-office-jobs",
  "tally-and-accounting-course-siliguri-bagdogra",
].flatMap((slug) => GUIDES.filter((g) => g.slug === slug));

const WHY = [
  {
    title: "Hands-on from day one",
    text: "Every class is at a computer. You practise what was just taught, with the trainer in the room.",
  },
  {
    title: "Small batches, real attention",
    text: "Doubts get answered the same day. Trainers know every student by name.",
  },
  {
    title: "Monthly fee plans",
    text: "Pay month by month with a printed receipt for every payment. No hidden charges.",
  },
  {
    title: "Certificate on completion",
    text: "Finish the course and assessment and receive a CODE certificate for your file.",
  },
];

export default async function HomePage() {
  const [courses, offers, { upcoming }, gallery] = await Promise.all([getCourses(), getActiveOffers(), getEvents(), getGallery()]);
  const google = getGoogleReviews();
  // Most courses first, so the widest tile goes to the longest list.
  const tracks = Array.from(new Set(courses.map((c) => c.content.track)))
    .map((track) => ({ track, list: courses.filter((c) => c.content.track === track) }))
    .sort((a, b) => b.list.length - a.list.length);
  // Photos uploaded in /admin/gallery lead; the Google listing fills the rest.
  const moments: MediaItem[] = [
    ...gallery.map((g) => ({ src: g.url, width: g.width, height: g.height, alt: g.alt, caption: g.caption, unoptimized: true })),
    PHOTO.frontSteps,
    PHOTO.batchGroup,
    VIDEO.typing,
    PHOTO.celebration,
    PHOTO.cakeCutting,
  ].slice(0, 5);

  return (
    <>
      <JsonLd data={organizationSchema(courses.map((c) => ({ name: c.content.displayName, slug: c.content.slug })))} />
      <JsonLd
        data={webPageSchema({
          path: "/",
          name: "Computer centre in Bagdogra, Siliguri",
          description: ONE_LINER,
          dateModified: SITE_CONTENT_UPDATED,
          image: PHOTO.frontSteps.src,
        })}
      />
      <JsonLd data={faqSchema(FAQ)} />
      {courses.length > 0 && (
        <JsonLd
          data={courseListSchema(
            courses.map((c) => ({ name: c.content.displayName, slug: c.content.slug, summary: c.content.summary })),
          )}
        />
      )}

      {/* HERO — a real class, filmed in the lab */}
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-[var(--s-ink)] text-white md:min-h-[min(46rem,calc(100svh-4.5rem))] md:items-center">
        <HeroVideo />
        <div className="s-container relative pb-24 pt-10 sm:py-16">
          <h1 className="max-w-2xl text-[2.6rem] leading-[1.04] text-white sm:text-6xl lg:text-7xl">Computer courses in Bagdogra, taught the practical way.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
            From your first click to job-ready skills in web design, ecommerce, digital marketing and AI. Small batches, hands-on classes and monthly fee
            plans.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/courses" className="s-btn s-btn--accent">
              See all courses
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--white">
              Ask on WhatsApp
            </a>
          </div>
          <GoogleBadge size="sm" tone="dark" rating={google.rating} count={google.count} href={google.mapsUrl} className="mt-8" />
        </div>
      </section>

      {/* OFFERS */}
      {offers.length > 0 && (
        <section className="border-b border-[var(--s-line)]" id="offers">
          <div className="s-container py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="Current offers" lead="Limited-period admission offers at the centre." />
              <Link href="/offers" className="s-btn s-btn--outline s-btn--sm">
                All offers
              </Link>
            </div>
            <div className={`mt-8 grid gap-5 ${offers.length > 1 ? "md:grid-cols-2" : ""}`}>
              {offers.slice(0, 2).map((o) => (
                <OfferCard key={o.id} offer={o} featured={offers.length === 1} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* COURSES — one photo per track, every course listed under it */}
      <section id="courses">
        <div className="s-container py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="Courses for every starting point"
              lead="Begin with the basics or go straight to a specialist skill. Ask us for the current fee and batch timing."
            />
            <Link href="/courses" className="s-btn s-btn--outline s-btn--sm">
              Compare all courses
            </Link>
          </div>
          {courses.length > 0 ? (
            <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-6">
              {tracks.map(({ track, list }, i) => (
                <div key={track} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
                  <Image
                    src={TRACK_PHOTO[track].src}
                    alt={TRACK_PHOTO[track].alt}
                    width={TRACK_PHOTO[track].width}
                    height={TRACK_PHOTO[track].height}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 47rem"
                    className={`w-full rounded-lg object-cover ${i < 2 ? "aspect-[16/9]" : "aspect-[3/2]"}`}
                  />
                  <h3 className="mt-5 text-2xl">{track}</h3>
                  <div className="mt-1">
                    <CourseRows courses={list} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-8 rounded-lg border border-dashed border-[var(--s-line-2)] p-8 text-center text-[var(--s-muted)]">
              The course list is temporarily unavailable. Call {PHONE_DISPLAY} for the current catalogue.
            </p>
          )}
        </div>
      </section>

      {/* WHY */}
      <PhotoSplit photo={PHOTO.counselling} side="left" position="60% 50%">
        <h2 className="text-3xl leading-tight sm:text-4xl">A centre built around practice, not lectures</h2>
        <dl className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {WHY.map((w) => (
            <div key={w.title}>
              <dt className="text-lg font-semibold leading-snug text-[var(--s-ink)]">{w.title}</dt>
              <dd className="mt-1.5 leading-relaxed">{w.text}</dd>
            </div>
          ))}
        </dl>
      </PhotoSplit>

      {/* PHOTOS AND VIDEOS */}
      <section>
        <div className="s-container flex flex-wrap items-end justify-between gap-4 pb-10 pt-16 sm:pt-24">
          <SectionHeading title="Real moments at CODE" lead="Classes, batch photos and the odd surprise cake. Tap any of them to see it full size." />
          <Link href="/gallery" className="s-btn s-btn--outline s-btn--sm">
            See all {gallery.length + MAPS_MEDIA.length} photos and videos
          </Link>
        </div>
        <MediaGrid layout="mosaic" items={moments} />
      </section>

      {/* GUIDES — the questions people ask a search box before they ask us. */}
      <section className="mt-16 bg-[var(--s-paper-2)] sm:mt-24" id="guides">
        <div className="s-container py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Read before you choose" lead="DCA or ADCA? Which course after Class 12? What should a Tally or coding class teach? Short, honest answers from the trainers." />
            <Link href="/guides" className="s-btn s-btn--outline s-btn--sm">
              All guides
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="s-card block h-full p-5 transition-colors hover:border-[var(--s-ink)]">
                  <span className="font-semibold leading-snug text-[var(--s-ink)]">{g.title}</span>
                  <span className="mt-2 block text-[var(--s-body)]">{g.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EVENTS */}
      {upcoming.length > 0 && (
        <section className="bg-[var(--s-paper-2)]">
          <div className="s-container py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading title="Events at the centre" lead="Demo classes, workshops and student events. Seats are limited." />
              <Link href="/events" className="s-btn s-btn--outline s-btn--sm">
                All events
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {upcoming.slice(0, 2).map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* REVIEWS */}
      <section id="reviews">
        <div className="s-container pt-14 sm:pt-20">
          <SectionHeading title="What students say on Google" align="center" />
        </div>
        <div className="pb-14 sm:pb-20">
          <GoogleReviews />
        </div>
      </section>

      {/* LOCAL — who and where the centre is for, in plain sentences a search or answer engine can quote. */}
      <div id="bagdogra">
        <PhotoSplit photo={PHOTO.shopfrontNight} tone="ink" position="50% 30%">
          <h2 className="text-3xl leading-tight text-white sm:text-4xl">A computer institute in Bagdogra, within reach of Siliguri</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            CODE is on Lokenath Nagar Road in Bagdogra, {LANDMARKS[0].distance} from {LANDMARKS[0].name} and {LANDMARKS[1].distance} from {LANDMARKS[1].name}. Students
            come from across Bagdogra and the Siliguri side, and classes are explained in {LANGUAGES.join(", ")}.
          </p>
          <p lang="bn" className="mt-6 leading-relaxed text-white/85">
            বাগডোগরা ও শিলিগুড়ির ছাত্রছাত্রীদের জন্য কম্পিউটার কোর্স — CCA, DCA, ADCA, ওয়েব ডিজাইন, ই-কমার্স, ডিজিটাল মার্কেটিং ও AI। ক্লাস বাংলা, হিন্দি বা ইংরেজিতে বোঝানো হয়; মাসিক ফি প্ল্যান আছে।
          </p>
          <p lang="hi" className="mt-3 leading-relaxed text-white/85">
            बागडोगरा और सिलीगुड़ी के छात्रों के लिए कंप्यूटर कोर्स — CCA, DCA, ADCA, वेब डिज़ाइन, ई-कॉमर्स, डिजिटल मार्केटिंग और AI। क्लास बांग्ला, हिंदी या अंग्रेज़ी में समझाई जाती है; मासिक फीस प्लान उपलब्ध।
          </p>
        </PhotoSplit>
      </div>
      <section className="bg-white">
        <div className="s-container grid gap-10 py-14 sm:py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="text-xl">Getting here</h3>
            <dl className="mt-3 divide-y divide-[var(--s-line)]">
              {LANDMARKS.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt>{l.name}</dt>
                  <dd className="shrink-0 font-semibold text-[var(--s-ink)]">{l.distance}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-[var(--s-muted)]">Straight-line distances. Buses, autos and bikes reach the centre from all of these.</p>
          </div>
          <div>
            <h3 className="text-xl">Areas we serve</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {AREAS_SERVED.map((a) => (
                <li key={a} className="s-chip border border-[var(--s-line-2)] text-[var(--s-ink)]">
                  {a}
                </li>
              ))}
            </ul>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline s-btn--sm mt-6">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* FAQ + LOCATION */}
      <section className="bg-[var(--s-paper-2)]">
        <div className="s-container grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading title="Questions parents and students ask" />
            <div className="mt-8">
              <Faq items={FAQ} />
            </div>
          </div>
          <div className="s-card s-card--lift h-fit overflow-hidden">
            <iframe
              title="Map: CODE — Computer & Digital Excellence, Bagdogra"
              src="https://www.google.com/maps?q=Computer+and+Digital+Excellence+-+CODE,+Bagdogra&output=embed"
              className="h-64 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-6">
              <p className="s-eyebrow">Find us</p>
              <address className="mt-3 not-italic leading-relaxed text-[var(--s-ink)]">
                {ADDRESS_LINES.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-2 text-sm text-[var(--s-muted)]">{HOURS}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={`tel:${PHONE_TEL}`} className="s-btn s-btn--sm">
                  Call {PHONE_DISPLAY}
                </a>
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline s-btn--sm">
                  Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="s-band text-white">
        <div className="s-container flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl text-white">Not sure which course fits?</h2>
            <p className="mt-2 max-w-lg text-white/75">
              Tell us your goal and we&apos;ll suggest a starting point, the batch timing and the fee plan. No pressure.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
              WhatsApp us
            </a>
            <Link href="/contact" className="s-btn s-btn--white">
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
