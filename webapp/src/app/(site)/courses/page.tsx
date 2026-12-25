import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CourseRows } from "@/components/site/CourseRows";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { PhotoSplit } from "@/components/site/PhotoSplit";
import { SectionHeading } from "@/components/site/SectionHeading";
import { JsonLd } from "@/components/JsonLd";
import { getCourses } from "@/lib/content";
import { PHOTO, TRACK_PHOTO, VIDEO } from "@/lib/maps-photos";
import { COURSE_CONTENT_UPDATED } from "@/lib/course-content";
import { OG_IMAGE, breadcrumbSchema, courseListSchema, webPageSchema } from "@/lib/seo";
import { PHONE_DISPLAY, whatsappLink } from "@/lib/site";

export const revalidate = 300;

const DESCRIPTION =
  "Compare every computer course at CODE, Bagdogra by duration, level and who it suits: CCA, DCA, ADCA, web design, ecommerce, digital marketing and AI.";

export const metadata: Metadata = {
  title: "Computer Courses in Bagdogra, Siliguri",
  description: DESCRIPTION,
  alternates: { canonical: "/courses" },
  openGraph: { ...OG_IMAGE, url: "/courses", title: "Computer Courses in Bagdogra, Siliguri | CODE" },
};

export default async function CoursesPage() {
  const courses = await getCourses();
  const tracks = Array.from(new Set(courses.map((c) => c.content.track)));

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }])} />
      <JsonLd data={webPageSchema({ path: "/courses", name: "Computer courses in Bagdogra, Siliguri", description: DESCRIPTION, dateModified: COURSE_CONTENT_UPDATED, type: "CollectionPage", image: PHOTO.labBatch.src })} />
      {courses.length > 0 && (
        <JsonLd
          data={courseListSchema(
            courses.map((c) => ({ name: c.content.displayName, slug: c.content.slug, summary: c.content.summary })),
          )}
        />
      )}

      <PhotoSplit photo={PHOTO.labBatch} priority>
        <SectionHeading as="h1" title="Computer courses in Bagdogra, Siliguri" lead="Every course in one place. Pick a track, compare durations and read the syllabus. Ask at the desk or on WhatsApp for the current fee and batch." />
        {tracks.length > 1 && (
          <div className="mt-7 flex flex-wrap gap-2">
            {tracks.map((t) => (
              <a key={t} href={`#${t.toLowerCase().replace(/\s+/g, "-")}`} className="s-chip border border-[var(--s-line-2)] bg-white text-[var(--s-ink)] hover:border-[var(--s-ink)]">
                {t}
              </a>
            ))}
          </div>
        )}
      </PhotoSplit>

      <section>
        <div className="s-container pb-4 pt-16">
          {courses.length === 0 ? (
            <p className="rounded-lg border border-dashed border-[var(--s-line-2)] p-10 text-center text-[var(--s-muted)]">
              The course list is temporarily unavailable. Call {PHONE_DISPLAY} for the current catalogue.
            </p>
          ) : (
            tracks.map((track) => {
              const list = courses.filter((c) => c.content.track === track);
              return (
                <div key={track} id={track.toLowerCase().replace(/\s+/g, "-")} className="grid scroll-mt-20 gap-6 border-t border-[var(--s-line-2)] py-10 first:border-0 first:pt-0 lg:grid-cols-[22rem_1fr] lg:gap-12">
                  <div>
                    <Image src={TRACK_PHOTO[track].src} alt={TRACK_PHOTO[track].alt} width={TRACK_PHOTO[track].width} height={TRACK_PHOTO[track].height} sizes="(max-width: 1024px) 100vw, 22rem" className="aspect-[16/9] w-full rounded-lg object-cover lg:aspect-[4/3]" />
                  </div>
                  <div>
                    <h2 className="text-3xl">{track}</h2>
                    <div className="mt-2">
                      <CourseRows courses={list} detailed />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      <PhotoStrip title="Every course is taught at a computer, with the batch around you." photos={[VIDEO.typing, PHOTO.frontSteps, VIDEO.coding, PHOTO.celebration]} />

      {courses.length > 0 && (
        <section className="bg-white">
          <div className="s-container py-14 sm:py-20">
            <SectionHeading title="Which course should you start with?" lead="New to computers: CCA. Want office or data-entry work: DCA. Want programming, databases and web basics in one programme: ADCA. Already comfortable on a computer: go straight to web design, ecommerce, digital marketing or AI." />
            <div className="s-card mt-8 overflow-x-auto">
              <table className="w-full min-w-[52rem] text-sm">
                <caption className="px-5 pt-4 text-left text-[var(--s-muted)]">All courses compared by level, duration and who they suit</caption>
                <thead>
                  <tr className="border-b border-[var(--s-line)] text-left text-sm text-[var(--s-muted)]">
                    <th scope="col" className="px-5 py-3 font-semibold">Course</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Take it if</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Level</th>
                    <th scope="col" className="px-5 py-3 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c) => (
                    <tr key={c.id} className="border-b border-[var(--s-line)] align-top last:border-0">
                      <th scope="row" className="px-5 py-3 text-left font-semibold text-[var(--s-ink)]">
                        <Link href={`/courses/${c.content.slug}`} className="hover:text-[var(--s-accent)]">
                          {c.content.displayName}
                        </Link>
                      </th>
                      <td className="px-5 py-3 leading-relaxed">{c.content.depth?.goodFit[0] ?? c.content.whoFor}</td>
                      <td className="px-5 py-3">{c.content.level}</td>
                      <td className="whitespace-nowrap px-5 py-3">{c.duration ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
                Ask about fees &amp; batches
              </a>
              <Link href="/contact" className="s-btn s-btn--outline">
                Request a call back
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
