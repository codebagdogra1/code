import Link from "next/link";
import type { PublicCourse } from "@/lib/content";

// Courses as a plain list: name on the left, how long it takes on the right.
export function CourseRows({ courses, detailed = false }: { courses: PublicCourse[]; detailed?: boolean }) {
  return (
    <ul className="divide-y divide-[var(--s-line-2)]">
      {courses.map((c) => (
        <li key={c.id}>
          <Link href={`/courses/${c.content.slug}`} className="group flex items-baseline justify-between gap-4 py-3.5">
            <span className="min-w-0">
              <span className={`font-semibold leading-snug text-[var(--s-ink)] underline-offset-4 group-hover:underline ${detailed ? "text-xl" : "text-base"}`}>{c.content.displayName}</span>
              {detailed && <span className="mt-1 block max-w-xl leading-relaxed text-[var(--s-body)]">{c.content.summary}</span>}
            </span>
            <span className="shrink-0 text-right">
              <span className="font-semibold text-[var(--s-ink)]">{c.duration ?? "Ask us"}</span>
              {detailed && <span className="block text-sm text-[var(--s-muted)]">{c.content.level}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
