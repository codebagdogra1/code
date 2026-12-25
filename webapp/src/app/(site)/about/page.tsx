import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GoogleReviews } from "@/components/site/GoogleReviews";
import { MediaImage } from "@/components/site/MediaImage";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { PhotoSplit } from "@/components/site/PhotoSplit";
import { SectionHeading } from "@/components/site/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { getGallery } from "@/lib/content";
import { PHOTO, VIDEO } from "@/lib/maps-photos";
import { OG_IMAGE, breadcrumbSchema, webPageSchema } from "@/lib/seo";
import { ONE_LINER, SITE_CONTENT_UPDATED, whatsappLink } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "About CODE — Computer Training Centre in Bagdogra",
  description: "Who runs CODE, how classes work and what students say. An independent computer training centre in Bagdogra, Siliguri, teaching in small, practical batches.",
  alternates: { canonical: "/about" },
  openGraph: { ...OG_IMAGE, url: "/about", title: "About CODE Bagdogra" },
};

const VALUES = [
  { title: "Practice over theory", text: "A lesson is not finished until you have done it yourself on the machine in front of you." },
  { title: "Honest fees", text: "One clear fee quoted at the desk, monthly plans, printed receipts, no surprises." },
  { title: "Local and reachable", text: "We are in Lokenath Nagar, Bagdogra. Drop in, call, or message on WhatsApp — a real person answers." },
  { title: "Skills that get used", text: "Courses are built around what students, shop owners and job seekers in Siliguri actually need." },
];

export default async function AboutPage() {
  const photos = await getGallery(4);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <JsonLd data={webPageSchema({ path: "/about", name: "About CODE, Bagdogra", description: ONE_LINER, dateModified: SITE_CONTENT_UPDATED, type: "AboutPage", image: PHOTO.frontSteps.src })} />

      <PhotoSplit photo={PHOTO.frontSteps} priority>
        <SectionHeading as="h1" title="A computer centre for Bagdogra, run by people who teach" lead="CODE — Computer & Digital Excellence — is an independent training centre in Bagdogra, Siliguri. We teach the computer and digital skills people here need: for school and college, for office jobs, for running a shop online, and for building a career in web, ecommerce, marketing or AI." />
      </PhotoSplit>

      <section>
        <div className="s-container grid gap-10 py-16 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-5 text-[var(--s-body)]">
            <p className="text-lg leading-relaxed text-[var(--s-ink)]">
              Most of our students have never sat a formal computer class before. Many are school students; some are parents; many are
              job seekers who need a diploma to apply with. So every course starts where you are, moves at the pace of the batch, and
              is taught at a computer, not a whiteboard.
            </p>
            <p>
              The catalogue runs from CCA, DCA and ADCA — the standard computer-application certificates and diplomas — through to
              specialist programmes in web design, ecommerce, digital marketing and AI prompt engineering. Each has a full-payment
              fee and a monthly plan, and every payment gets a printed receipt.
            </p>
            <p>
              The centre is open Monday to Saturday from 11 AM to 9 PM, so batches fit around school, college and work. Students
              travel in from Upper Bagdogra, Bihar More, Shibmandir, Medical, Matigara, Siliguri and Naxalbari —{" "}
              <Link href="/areas" className="font-semibold text-[var(--s-ink)] underline decoration-[var(--s-accent)] decoration-2 underline-offset-4">
                see the route and batch advice for your area
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/courses" className="s-btn">
                Browse courses
              </Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline">
                Talk to us
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 self-start">
            {photos.length > 0
              ? photos.map((p, i) => (
                  <MediaImage key={p.id} media={p} sizes="(max-width: 1024px) 50vw, 25vw" className={`w-full rounded-lg object-cover ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square"}`} />
                ))
              : [PHOTO.trainerClass, PHOTO.alumniAward, PHOTO.workstations].map((p, i) => (
                  <Image key={p.src} src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(max-width: 1024px) 100vw, 47rem" className={`w-full rounded-lg object-cover ${i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-[4/3]"}`} />
                ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--s-paper-2)]">
          <div className="s-container py-14 sm:py-20">
            <SectionHeading title="What you can expect" />
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v) => (
                <div key={v.title}>
                  <h3 className="text-lg">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-[var(--s-body)]">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      <PhotoStrip title="Life at the centre, as students and trainers post it" photos={[PHOTO.celebration, VIDEO.typing, PHOTO.labBatch, PHOTO.cakeCutting]} />

      <section id="reviews">
        <div className="s-container pt-14 sm:pt-20">
          <SectionHeading title="In students' words" align="center" />
        </div>
        <div className="pb-14 sm:pb-20">
          <GoogleReviews />
        </div>
      </section>
    </>
  );
}
