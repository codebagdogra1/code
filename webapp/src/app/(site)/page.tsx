import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CourseRows } from "@/components/site/CourseRows";
import { EventCard } from "@/components/site/EventCard";
import { Faq } from "@/components/site/Faq";
import { GoogleBadge } from "@/components/site/GoogleBadge";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { GuideArt } from "@/components/site/GuideArt";
import { HeroVideo } from "@/components/site/HeroVideo";
import { MediaGrid, type MediaItem } from "@/components/site/MediaGrid";
import { PhotoSplit } from "@/components/site/PhotoSplit";
import { OfferCard } from "@/components/site/OfferCard";
import { HowFar } from "@/components/site/HowFar";
import { ParentIcon, type ParentIconName } from "@/components/site/ParentIcon";
import { ReviewQuote } from "@/components/site/ReviewQuote";
import { SampleReceipt } from "@/components/site/SampleReceipt";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { JsonLd } from "@/components/JsonLd";
import { getActiveOffers, getCourses, getEvents, getGallery } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import { FAQ } from "@/lib/course-content";
import { GUIDES } from "@/lib/guides";
import { MAPS_MEDIA, PHOTO, TRACK_PHOTO, VIDEO } from "@/lib/maps-photos";
import { OG_IMAGE, courseListSchema, faqSchema, organizationSchema, webPageSchema } from "@/lib/seo";
import {
  ADDRESS_LINES,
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

// What a parent wants settled before paying. Each answer is a promise the desk
// already makes; don't add one here that the centre can't keep.
const PARENTS_ASK: { icon: ParentIconName; q: string; a: string }[] = [
  {
    icon: "practice",
    q: "Will my child practise, or only listen?",
    a: "Practise. Every class is at a computer, and students do what was just taught with the trainer in the room.",
  },
  {
    icon: "noticed",
    q: "Will anyone notice if they fall behind?",
    a: "Yes. Batches are small, trainers know every student by name, and doubts are answered the same day.",
  },
  {
    icon: "fee",
    q: "Is the fee clear from the start?",
    a: "You hear the full fee at the desk before joining. Pay at once or month by month, with no hidden charges.",
  },
  {
    icon: "certificate",
    q: "What do they get at the end?",
    a: "A certificate issued by CODE, a private training centre, once they complete the course and its assessment.",
  },
];

const JOINING = [
  { title: "Visit or message us", text: `Walk in ${HOURS}, or fix a time on WhatsApp. Parents are welcome.` },
  { title: "See the lab and meet the trainer", text: "Look around, ask anything about the course, and tell us what the student wants to do." },
  { title: "Choose a course, a batch time and a fee plan", text: "Go home and think it over if you like." },
  { title: "Join at the desk", text: "You leave with a printed receipt, and another one for every payment after that." },
];

// Verbatim pieces of real Google reviews, matched by author. If a review leaves
// the snapshot, its quote disappears from the page with it.
const ABOUT_THE_TEACHER = [
  { author: "Yash Raj saha", excerpt: "sir is always patient and ready to clear doubts." },
  { author: "NABANITA BISWAS", excerpt: "The teaching quality is perfect because the teacher himself is an engineer." },
  { author: "Subhadip Banerjee", excerpt: "Thanks to Gautam sir, I'm able to learn programming and got a job in Zivame android app team." },
];

export default async function HomePage() {
  const [courses, offers, { upcoming }, gallery] = await Promise.all([getCourses(), getActiveOffers(), getEvents(), getGallery()]);
  const google = getGoogleReviews();
  const byAuthor = (author: string) => google.reviews.find((r) => r.author === author);
  const teacherQuotes = ABOUT_THE_TEACHER.flatMap(({ author, excerpt }) => {
    const review = byAuthor(author);
    return review?.text.includes(excerpt) ? [{ review, excerpt }] : [];
  });
  // Most courses first, so the widest tile goes to the longest list.
  const tracks = Array.from(new Set(courses.map((c) => c.content.track)))
    .map((track) => ({ track, list: courses.filter((c) => c.content.track === track) }))
    .sort((a, b) => b.list.length - a.list.length);
  // Photos uploaded in /admin/gallery lead; the Google listing fills the rest.
  const moments: MediaItem[] = [
    ...gallery.map((g) => ({ src: g.url, width: g.width, height: g.height, alt: g.alt, caption: g.caption, unoptimized: true })),
    PHOTO.batchGroup,
    VIDEO.typing,
    PHOTO.celebration,
    VIDEO.coding,
    PHOTO.frontDesk,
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
          <h1 className="max-w-2xl text-[2.6rem] leading-[1.04] text-white sm:text-6xl lg:text-7xl">Computer centre in Bagdogra for practical courses.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">
            From your first click to job-ready skills in web design, ecommerce, digital marketing and AI. Small batches, hands-on classes and monthly fee
            plans.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
              <WhatsAppIcon /> Ask on WhatsApp
            </a>
            <Link href="/courses" className="s-btn s-btn--white">
              See all courses
            </Link>
          </div>
          <GoogleBadge size="sm" tone="dark" rating={google.rating} count={google.count} href={google.mapsUrl} className="mt-8" />
        </div>
      </section>

      {/* THE TEACHER — the first thing a family wants to know is who will be in the room */}
      <section id="teacher">
        <div className="s-container grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <figure>
            <Image
              src={PHOTO.cakeCutting.src}
              alt={PHOTO.cakeCutting.alt}
              width={PHOTO.cakeCutting.width}
              height={PHOTO.cakeCutting.height}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full rounded-lg"
            />
            <figcaption className="mt-3 text-[var(--s-body)]">{PHOTO.cakeCutting.caption}</figcaption>
          </figure>
          <div>
            <SectionHeading title="Meet the teacher before you pay anything" lead="Come in, sit down with the trainer and ask your questions. This is what students have said about the teaching on Google." />
            <div className="mt-8 space-y-7">
              {teacherQuotes.map(({ review, excerpt }) => (
                <ReviewQuote key={review.id} review={review} excerpt={excerpt} />
              ))}
            </div>
            <figure className="mt-9 flex items-center gap-4 border-t border-[var(--s-line)] pt-7">
              <Image
                src={PHOTO.alumniAward.src}
                alt={PHOTO.alumniAward.alt}
                width={PHOTO.alumniAward.width}
                height={PHOTO.alumniAward.height}
                sizes="10rem"
                className="aspect-[4/3] w-32 shrink-0 rounded-lg object-cover sm:w-40"
              />
              <figcaption className="font-semibold leading-snug text-[var(--s-ink)]">{PHOTO.alumniAward.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* COURSES — one photo per track, every course listed under it */}
      <section id="courses" className="bg-[var(--s-paper-2)]">
        <div className="s-container py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              title="Courses for every starting point"
              lead="Most of our students had never sat a formal computer class before. Begin with the basics or go straight to a specialist skill, explained in Bengali, Hindi or English."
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

      {/* PARENTS — the worries behind "how much is it?", with the receipt as evidence */}
      <section id="parents">
        <div className="s-container grid gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="flex flex-col justify-center">
            <SectionHeading title="For parents: what you are paying for" lead="Four things families ask us before they pay, and what we promise." />
            <dl className="mt-8 space-y-2">
              {PARENTS_ASK.map((p) => (
                <div key={p.q} className="s-live grid grid-cols-[auto_1fr] items-start gap-x-5 py-3 sm:gap-x-6">
                  <ParentIcon name={p.icon} />
                  <div>
                    <dt className="text-xl font-bold leading-snug text-[var(--s-ink)]">{p.q}</dt>
                    <dd className="mt-1 max-w-xl text-lg leading-relaxed">{p.a}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`tel:${PHONE_TEL}`} className="s-btn">
                Call {PHONE_DISPLAY}
              </a>
              <a href={whatsappLink("the fee and monthly plan for a course")} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline">
                <WhatsAppIcon /> Ask for the fee
              </a>
            </div>
          </div>
          <SampleReceipt />
        </div>
      </section>

      {/* PHOTOS AND VIDEOS */}
      <section className="bg-[var(--s-paper-2)]">
        <div className="s-container flex flex-wrap items-end justify-between gap-4 pb-10 pt-16 sm:pt-24">
          <SectionHeading title="Real moments at CODE" lead="Classes, batch photos and the odd surprise cake. Tap any of them to see it full size." />
          <Link href="/gallery" className="s-btn s-btn--outline s-btn--sm">
            See all {gallery.length + MAPS_MEDIA.length} photos and videos
          </Link>
        </div>
        <MediaGrid layout="mosaic" items={moments} />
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

      {/* JOINING — nothing unexpected between the first message and the first class */}
      <PhotoSplit photo={PHOTO.counselling} side="left" position="40% 50%">
        <h2 className="text-3xl leading-tight sm:text-4xl">How joining works</h2>
        <ol className="mt-8 space-y-6">
          {JOINING.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--s-ink)] font-semibold text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="pt-1 text-xl font-semibold leading-snug">{step.title}</h3>
                <p className="mt-1 max-w-md text-lg leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={whatsappLink("a visit to the centre")} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
            <WhatsAppIcon /> Plan a visit on WhatsApp
          </a>
          <a href={`tel:${PHONE_TEL}`} className="s-btn s-btn--outline">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </PhotoSplit>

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
        <div className="s-container py-16 sm:py-24">
          <HowFar />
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
          <div className="s-card s-card--lift h-fit overflow-hidden lg:sticky lg:top-24">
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

      {/* GUIDES — the questions people ask a search box before they ask us. */}
      <section id="guides">
        <div className="s-container py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title="Still deciding? Read before you choose" lead="DCA or ADCA? Which course after Class 12? What should a Tally or coding class teach? Short, honest answers from the trainers." />
            <Link href="/guides" className="s-btn s-btn--outline s-btn--sm">
              All guides
            </Link>
          </div>
          <ul className="s-rail mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:p-0 lg:grid-cols-3">
            {HOME_GUIDES.map((g) => (
              <li key={g.slug} className="s-guide s-live s-card relative flex w-[82%] shrink-0 snap-start flex-col overflow-hidden sm:w-auto">
                <GuideArt slug={g.slug} />
                <Link href={`/guides/${g.slug}`} className="block flex-1 px-5 pt-5 after:absolute after:inset-0 after:rounded-[var(--s-radius)]">
                  <span className="block text-lg font-semibold leading-snug text-[var(--s-ink)]">{g.title}</span>
                  <span className="mt-2 block text-[var(--s-body)]">{g.description}</span>
                </Link>
                <span aria-hidden className="flex items-center gap-2 px-5 pb-5 pt-4 font-semibold text-[var(--s-accent-text)]">
                  Read the guide
                  <svg className="s-guide__arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA — an invitation to look, not to buy */}
      <PhotoSplit photo={PHOTO.frontSteps} tone="ink" position="50% 65%">
        <h2 className="text-3xl leading-tight text-white sm:text-4xl">Come and see CODE before you decide</h2>
        <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/85">
          Bring your son or daughter, or come on your own. See the lab, meet the trainer and ask which course fits. No pressure to join.
        </p>
        <p className="mt-5 text-lg font-semibold text-white">
          {HOURS}
          <span className="block font-normal text-white/85">{ADDRESS_LINES[0]}, Bagdogra</span>
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappLink("a visit to the centre")} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
            <WhatsAppIcon /> Plan a visit on WhatsApp
          </a>
          <a href={`tel:${PHONE_TEL}`} className="s-btn s-btn--white">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </PhotoSplit>
    </>
  );
}
