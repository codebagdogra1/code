import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCard } from "@/components/site/CourseCard";
import { Faq } from "@/components/site/Faq";
import { RichText } from "@/components/site/GuideBlocks";
import { PhotoStrip } from "@/components/site/PhotoStrip";
import { JsonLd } from "@/components/JsonLd";
import { getCourseBySlug, getCourses } from "@/lib/content";
import { COURSE_CONTENT, COURSE_CONTENT_UPDATED } from "@/lib/course-content";
import { formatDate, guidesForCourse } from "@/lib/guides";
import { PHOTO, TRACK_PHOTO, VIDEO } from "@/lib/maps-photos";
import { OG_IMAGE, breadcrumbSchema, courseSchema, faqSchema, webPageSchema } from "@/lib/seo";
import { LANGUAGES, LOCALITY, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/site";

export const revalidate = 300;

export async function generateStaticParams() {
  return Object.values(COURSE_CONTENT).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return { title: "Course not found" };
  const c = course.content;
  const title = c.seoTitle ?? `${c.shortName ?? c.displayName} Course in Bagdogra, Siliguri`;
  const description = c.depth?.metaDescription ?? c.summary;
  return {
    // The template would append "| CODE Bagdogra"; these titles already carry the place.
    title: { absolute: `${title} | CODE` },
    description,
    alternates: { canonical: `/courses/${slug}` },
    openGraph: { ...OG_IMAGE, url: `/courses/${slug}`, title: `${title} | CODE`, description },
  };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const c = course.content;
  const all = await getCourses();
  const related = all.filter((o) => o.id !== course.id && (o.content.track === c.track || o.name === c.idealNext)).slice(0, 3);
  const next = c.idealNext ? all.find((o) => o.name === c.idealNext) : undefined;
  const photo = TRACK_PHOTO[c.track];
  const short = c.shortName ?? c.displayName;
  const faq = c.faq ?? [];
  const guides = guidesForCourse(course.name);
  const title = c.seoTitle ?? `${short} Course in Bagdogra`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Courses", path: "/courses" },
          { name: c.displayName, path: `/courses/${slug}` },
        ])}
      />
      <JsonLd
        data={courseSchema({
          name: c.displayName,
          slug,
          summary: c.definition ?? c.summary,
          duration: course.duration,
          level: c.level,
          modules: c.modules,
          outcomes: c.outcomes,
          prerequisites: c.prerequisites,
          whoFor: c.whoFor,
          image: photo.src,
        })}
      />
      {faq.length > 0 && <JsonLd data={faqSchema(faq)} />}
      <JsonLd data={webPageSchema({ path: `/courses/${slug}`, name: title, description: c.definition ?? c.summary, dateModified: COURSE_CONTENT_UPDATED, type: "ItemPage", image: photo.src })} />

      <section className="s-band text-white">
        <div className="s-container py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="hover:text-white">Home</Link> / <Link href="/courses" className="hover:text-white">Courses</Link> / <span className="text-white/80">{c.displayName}</span>
          </nav>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="s-eyebrow s-eyebrow--light">{c.track} · {c.level}</p>
              <h1 className="mt-3 text-4xl leading-tight text-white sm:text-5xl">
                {c.displayName}{" "}
                <span className="mt-2 block text-xl font-semibold text-white/80 sm:text-2xl">Course in Bagdogra, Siliguri</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">{c.summary}</p>
              <p className="mt-4 text-sm text-white/60">
                Course information updated <time dateTime={COURSE_CONTENT_UPDATED}>{formatDate(COURSE_CONTENT_UPDATED)}</time>
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(c.displayName)} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent">
                  Enquire on WhatsApp
                </a>
                <Link href={`/contact?course=${encodeURIComponent(course.name)}`} className="s-btn s-btn--ghost-light">
                  Request a call back
                </Link>
              </div>
            </div>

            {/* Course facts card */}
            <div className="h-fit overflow-hidden rounded-lg bg-white text-[var(--s-ink)]">
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} priority sizes="(max-width: 1024px) 100vw, 28rem" className="aspect-[16/9] w-full object-cover" />
              <div className="p-6 sm:p-7">
              <p className="s-eyebrow">At a glance</p>
              <dl className="mt-4 space-y-4">
                <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-[var(--s-line-2)] pb-3">
                  <dt className="text-sm text-[var(--s-muted)]">Duration</dt>
                  <dd className="s-display text-lg font-bold">{course.duration ?? "Ask us"}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-dashed border-[var(--s-line-2)] pb-3">
                  <dt className="text-sm text-[var(--s-muted)]">Level</dt>
                  <dd className="s-display text-lg font-bold">{c.level}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-sm text-[var(--s-muted)]">Payment</dt>
                  <dd className="text-right font-semibold">Full or monthly plan</dd>
                </div>
              </dl>
              <p className="mt-5 leading-relaxed text-[var(--s-muted)]">
                Printed receipt for every payment. For the current fee, batch and start date, ask at the desk or call{" "}
                <a href={`tel:${PHONE_TEL}`} className="font-semibold text-[var(--s-ink)]">{PHONE_DISPLAY}</a>.
              </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Answer-first definition: one quotable paragraph an assistant or snippet can lift whole. */}
      {c.definition && (
        <section className="border-b border-[var(--s-line)] bg-white">
          <div className="s-container py-10 sm:py-12">
            <h2 className="text-2xl sm:text-3xl">What is {short}?</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[var(--s-ink)]">{c.definition}</p>
            <dl className="mt-6 grid max-w-3xl gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-sm text-[var(--s-muted)]">Where</dt>
                <dd className="mt-0.5 font-semibold text-[var(--s-ink)]">In person at CODE, {LOCALITY}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--s-muted)]">Taught in</dt>
                <dd className="mt-0.5 font-semibold text-[var(--s-ink)]">{LANGUAGES.join(", ")}</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--s-muted)]">Fee</dt>
                <dd className="mt-0.5 font-semibold text-[var(--s-ink)]">Full or monthly plan, quoted at the desk</dd>
              </div>
            </dl>
          </div>
        </section>
      )}

      {/* The same summary in Bengali and Hindi — the languages classes are explained in and
          the languages many local searches are typed in. Durations come from the database. */}
      {(c.summaryBn || c.summaryHi) && (
        <section className="border-b border-[var(--s-line)] bg-[var(--s-paper-2)]">
          <div className="s-container py-10 sm:py-12">
            <p className="s-eyebrow">বাংলায় · हिंदी में</p>
            <div className="mt-4 grid gap-8 md:grid-cols-2">
              {c.summaryBn && (
                <div lang="bn">
                  <h2 className="text-xl">সংক্ষেপে বাংলায়</h2>
                  <p className="mt-2 leading-relaxed text-[var(--s-ink)]">{c.summaryBn}</p>
                  <p className="mt-2 text-[var(--s-body)]">
                    মেয়াদ: <strong className="text-[var(--s-ink)]">{course.duration ?? "ডেস্কে জানুন"}</strong> · ফি: ডেস্কে বা WhatsApp-এ জানুন · ক্লাস বাংলা, হিন্দি বা ইংরেজিতে
                  </p>
                </div>
              )}
              {c.summaryHi && (
                <div lang="hi">
                  <h2 className="text-xl">संक्षेप में हिंदी में</h2>
                  <p className="mt-2 leading-relaxed text-[var(--s-ink)]">{c.summaryHi}</p>
                  <p className="mt-2 text-[var(--s-body)]">
                    अवधि: <strong className="text-[var(--s-ink)]">{course.duration ?? "डेस्क पर पूछें"}</strong> · फीस: डेस्क पर या WhatsApp पर पूछें · क्लास बांग्ला, हिंदी या अंग्रेज़ी में
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="s-container grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="s-eyebrow">Who it&apos;s for</p>
            <p className="mt-3 text-lg leading-relaxed text-[var(--s-ink)]">{c.whoFor}</p>
            {c.prerequisites && (
              <>
                <p className="s-eyebrow mt-8">Before you join</p>
                <p className="mt-3 text-[var(--s-body)]">{c.prerequisites}.</p>
              </>
            )}

            {c.outcomes.length > 0 && (
              <>
                <p className="s-eyebrow mt-10">What you&apos;ll be able to do</p>
                <ul className="mt-4 space-y-3">
                  {c.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-[var(--s-body)]">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--s-mint)] text-[var(--s-mint-ink)]" aria-hidden>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {c.modules.length > 0 && (
            <div className="s-card p-6 sm:p-8">
              <p className="s-eyebrow">Syllabus outline</p>
              <ol className="mt-4 space-y-3">
                {c.modules.map((m, i) => (
                  <li key={m} className="flex gap-4 border-b border-dashed border-[var(--s-line-2)] pb-3 last:border-0 last:pb-0">
                    <span className="w-6 shrink-0 text-sm text-[var(--s-accent)]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-sm text-[var(--s-ink)]">{m}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-5 text-sm text-[var(--s-muted)]">Topics are indicative and are updated as tools change. Ask for the detailed syllabus at the centre.</p>
            </div>
          )}
        </div>
      </section>

      {c.depth && (
        <section className="border-t border-[var(--s-line)] bg-white">
          <div className="s-container grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="min-w-0">
              <h2 className="text-2xl sm:text-3xl">What you do in each part of {short}</h2>
              <table className="mt-6 w-full text-left">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Part of the course</th>
                    <th scope="col">What you do at the computer</th>
                  </tr>
                </thead>
                <tbody>
                  {c.depth.practice.map(([part, task]) => (
                    <tr key={part} className="block border-b border-[var(--s-line)] py-3 align-top last:border-0 sm:table-row sm:py-0">
                      <th scope="row" className="block font-semibold text-[var(--s-ink)] sm:table-cell sm:w-[38%] sm:py-3 sm:pr-6">{part}</th>
                      <td className="mt-1 block leading-relaxed text-[var(--s-body)] sm:mt-0 sm:table-cell sm:py-3">{task}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl">Take {short} if</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed marker:text-[var(--s-accent)]">
                  {c.depth.goodFit.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl">Pick something else if</h2>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed marker:text-[var(--s-muted)]">
                  {c.depth.poorFit.map((t) => (
                    <li key={t}>
                      <RichText text={t} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section className="bg-[var(--s-paper-2)]">
          <div className="s-container grid gap-10 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-3xl sm:text-4xl">Questions about {short}</h2>
              <p className="mt-3 text-[var(--s-body)]">
                Anything else? Ask on WhatsApp or call {PHONE_DISPLAY} — a trainer answers, not a bot.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={whatsappLink(c.displayName)} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--accent s-btn--sm">
                  Ask on WhatsApp
                </a>
                <Link href="/courses" className="s-btn s-btn--outline s-btn--sm">
                  Compare courses
                </Link>
              </div>
            </div>
            <Faq items={faq} />
          </div>
        </section>
      )}

      {guides.length > 0 && (
        <section className="bg-white">
          <div className="s-container py-14 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl">Read before you decide on {short}</h2>
              </div>
              <Link href="/guides" className="s-btn s-btn--outline s-btn--sm">
                All guides
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="s-card block h-full p-5 transition-colors hover:border-[var(--s-ink)]">
                    <span className="font-semibold text-[var(--s-ink)]">{g.title}</span>
                    <span className="mt-1 block text-[var(--s-body)]">{g.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <PhotoStrip title="You learn with a small batch, and a trainer who knows your name." photos={[PHOTO.frontSteps, PHOTO.cakeCutting, VIDEO.typing, PHOTO.celebration]} />

      {(next || related.length > 0) && (
        <section className="bg-white">
          <div className="s-container py-14 sm:py-20">
            {next && (
              <div className="s-card mb-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="s-eyebrow">After this course</p>
                  <p className="mt-2 text-lg font-semibold text-[var(--s-ink)]">Most students continue to {next.content.displayName}.</p>
                </div>
                <Link href={`/courses/${next.content.slug}`} className="s-btn s-btn--sm">
                  View {next.content.displayName.split(" — ")[0]}
                </Link>
              </div>
            )}
            {related.length > 0 && (
              <>
                <h2 className="text-2xl">Related courses</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((r) => (
                    <CourseCard key={r.id} course={r} />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}
    </>
  );
}
