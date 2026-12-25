import Link from "next/link";
import type { PublicCourse } from "@/lib/content";

export function CourseCard({ course }: { course: PublicCourse }) {
  const c = course.content;
  return (
    <Link href={`/courses/${c.slug}`} className="s-card group flex h-full flex-col p-6 transition-colors hover:border-[var(--s-ink)]">
      <h3 className="text-xl leading-snug underline-offset-4 group-hover:underline">{c.displayName}</h3>
      <p className="mt-2 mb-5 line-clamp-3 flex-1 leading-relaxed text-[var(--s-body)]">{c.summary}</p>
      <p className="font-semibold text-[var(--s-ink)]">
        {course.duration ?? "Ask us for the duration"} <span className="font-normal text-[var(--s-muted)]">· {c.level}</span>
      </p>
    </Link>
  );
}
