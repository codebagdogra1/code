import Link from "next/link";
import { Logo } from "./Logo";
import { GoogleBadge } from "@/components/site/GoogleBadge";
import { getCourses } from "@/lib/content";
import { getGoogleReviews } from "@/lib/google-reviews";
import {
  ADDRESS_LINES,
  EMAIL,
  HOURS,
  HOURS_CLOSED,
  ONE_LINER,
  PHONE_DISPLAY,
  PHONE_TEL,
  whatsappLink,
} from "@/lib/site";

const LINKS = [
  { href: "/offers", label: "Current offers" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/guides", label: "Guides" },
  { href: "/glossary", label: "Glossary" },
  { href: "/about", label: "About the centre" },
  { href: "/contact", label: "Contact & directions" },
];

export async function SiteFooter() {
  const courses = await getCourses();
  const google = getGoogleReviews();
  return (
    <footer className="s-band mt-auto text-white/80">
      <div className="s-container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.1fr_0.8fr_1fr]">
        <div>
          <div className="inline-block rounded-lg bg-white px-4 py-3">
            <Logo className="h-9 w-auto" />
          </div>
          <p className="mt-5 max-w-sm text-base leading-relaxed">{ONE_LINER}</p>
          <GoogleBadge size="sm" tone="dark" rating={google.rating} count={google.count} href={google.mapsUrl} className="mt-5" />
        </div>

        <div>
          <p className="s-eyebrow s-eyebrow--light">Courses</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {courses.map((c) => (
              <li key={c.id}>
                <Link href={`/courses/${c.content.slug}`} className="hover:text-white">
                  {c.content.shortName ?? c.content.displayName}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/courses" className="hover:text-white">
                Compare all courses
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="s-eyebrow s-eyebrow--light">Explore</p>
          <ul className="mt-4 space-y-2.5 text-base">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="s-eyebrow s-eyebrow--light">Visit</p>
          <address className="mt-4 not-italic text-base leading-relaxed">
            {ADDRESS_LINES.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3 text-base">
            {HOURS}
            <span className="block text-white/60">{HOURS_CLOSED}</span>
          </p>
          <ul className="mt-3 space-y-1.5 text-base">
            <li>
              <a href={`tel:${PHONE_TEL}`} className="hover:text-white">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="hover:text-white">
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="s-container flex flex-col gap-2 py-5 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CODE — Computer &amp; Digital Excellence, Bagdogra. All rights reserved.</p>
          <p>
            Design by:{" "}
            <a
              href="https://vibhora.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 underline-offset-2 hover:text-white hover:underline"
            >
              Vibhora
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
