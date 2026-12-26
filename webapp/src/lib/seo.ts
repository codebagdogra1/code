import { AREAS } from "./areas";
import { MAPS_PHOTOS } from "./maps-photos";
import {
  AREAS_SERVED,
  BUSINESS_NAME,
  CLOSES,
  COUNTRY_CODE,
  EMAIL,
  GOOGLE_MAPS_URL,
  LANGUAGE_CODES,
  LOCALITY,
  MAP_LAT,
  MAP_LNG,
  ONE_LINER,
  OPENS,
  PHONE_DISPLAY,
  PHONE_TEL,
  POSTAL_CODE,
  REGION,
  SAME_AS,
  SHORT_NAME,
  STREET_ADDRESS,
  TAGLINE,
} from "./site";

const fallbackSiteUrl = "https://codebagdogra.netlify.app";

// Every locality the centre serves: the short home-page list plus the area pages.
const AREA_NAMES = Array.from(new Set<string>([...AREAS_SERVED, ...AREAS.map((a) => a.name)]));

/** The one public origin used in canonicals, sitemaps, Open Graph, and JSON-LD. */
export function siteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return fallbackSiteUrl;
  try {
    return new URL(configured).origin;
  } catch {
    return fallbackSiteUrl;
  }
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteUrl()}/`).toString();
}

export function organizationId(): string {
  return `${siteUrl()}/#organization`;
}

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: STREET_ADDRESS,
  addressLocality: LOCALITY,
  addressRegion: REGION,
  postalCode: POSTAL_CODE,
  addressCountry: COUNTRY_CODE,
};

/**
 * The organisation as it appears inside another node. The full record is only
 * on the home page, and a parser reads one page at a time, so a bare `@id`
 * elsewhere would point at nothing: carry the name, address and phone along.
 */
export function orgRef() {
  return {
    "@type": "EducationalOrganization",
    "@id": organizationId(),
    name: BUSINESS_NAME,
    url: siteUrl(),
    logo: absoluteUrl("/logo.png"),
    telephone: PHONE_TEL,
    address: POSTAL_ADDRESS,
    sameAs: SAME_AS,
  };
}

function websiteRef() {
  return { "@type": "WebSite", "@id": `${siteUrl()}/#website`, url: siteUrl(), name: BUSINESS_NAME };
}

/** The centre as a venue: where classes and events physically happen. */
function centrePlace(name: string = BUSINESS_NAME) {
  return {
    "@type": "Place",
    name,
    address: POSTAL_ADDRESS,
    geo: { "@type": "GeoCoordinates", latitude: MAP_LAT, longitude: MAP_LNG },
    hasMap: GOOGLE_MAPS_URL,
  };
}

export function organizationSchema(courses: ReadonlyArray<{ name: string; slug: string }> = []) {
  const url = siteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": organizationId(),
        name: BUSINESS_NAME,
        alternateName: [SHORT_NAME, "CODE Bagdogra", "Computer and Digital Excellence", "Computer and Digital Excellence - CODE", "CODE Computer Centre Bagdogra", "কোড বাগডোগরা", "कोड बागडोगरा"],
        slogan: TAGLINE,
        url,
        logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 2724, height: 993 },
        // Real photos of the centre and its students first; the logo last.
        image: [...MAPS_PHOTOS.map((p) => absoluteUrl(p.src)), absoluteUrl("/CODE%20Logo.png")],
        description: ONE_LINER,
        telephone: PHONE_TEL,
        email: EMAIL,
        hasMap: GOOGLE_MAPS_URL,
        sameAs: SAME_AS,
        geo: { "@type": "GeoCoordinates", latitude: MAP_LAT, longitude: MAP_LNG },
        areaServed: AREA_NAMES.map((name) => ({ "@type": "Place", name: `${name}, ${REGION}` })),
        knowsLanguage: [...LANGUAGE_CODES],
        knowsAbout: [
          "Computer fundamentals",
          "MS Office",
          "Certificate in Computer Application (CCA)",
          "Diploma in Computer Application (DCA)",
          "Advanced Diploma in Computer Application (ADCA)",
          "Web design (HTML, CSS, JavaScript, WordPress)",
          "Ecommerce (Shopify, Amazon, Flipkart, Meesho)",
          "Digital marketing (Meta Ads, Google Business Profile, WhatsApp marketing)",
          "AI prompt engineering (ChatGPT, Gemini)",
        ],
        currenciesAccepted: "INR",
        publicAccess: true,
        address: POSTAL_ADDRESS,
        ...(courses.length
          ? {
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Computer and digital-skills courses",
                itemListElement: courses.map((c) => ({
                  "@type": "Offer",
                  category: "Paid",
                  itemOffered: { "@type": "Course", "@id": absoluteUrl(`/courses/${c.slug}#course`), name: c.name, url: absoluteUrl(`/courses/${c.slug}`) },
                })),
              },
            }
          : {}),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: OPENS,
          closes: CLOSES,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: PHONE_DISPLAY,
          email: EMAIL,
          contactType: "admissions",
          availableLanguage: [...LANGUAGE_CODES],
          areaServed: AREA_NAMES.map((name) => ({ "@type": "Place", name: `${name}, ${REGION}` })),
        },
      },
      {
        // Google's site-name signal: must sit on the home page and agree with
        // og:site_name and the <title>. Keeps "Netlify" from being shown as the site.
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: BUSINESS_NAME,
        alternateName: ["CODE Bagdogra", SHORT_NAME],
        publisher: { "@id": organizationId() },
        // English pages with Bengali and Hindi course summaries.
        inLanguage: ["en-IN", "bn", "hi"],
      },
    ],
  };
}

export function breadcrumbSchema(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function courseListSchema(courses: ReadonlyArray<{ name: string; slug: string; summary: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Computer and digital-skills courses at CODE, Bagdogra",
    itemListElement: courses.map((c, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: c.name,
        description: c.summary,
        url: absoluteUrl(`/courses/${c.slug}`),
        provider: orgRef(),
      },
    })),
  };
}

/** "6 months" → "P6M", "8 weeks" → "P8W", "1 year" → "P1Y"; null when unparseable. */
export function isoDuration(text: string | null | undefined): string | null {
  if (!text) return null;
  const m = text.trim().match(/^(\d+)\s*(day|week|month|year)s?$/i);
  if (!m) return null;
  const unit = { day: "D", week: "W", month: "M", year: "Y" }[m[2].toLowerCase() as "day" | "week" | "month" | "year"];
  return `P${m[1]}${unit}`;
}

export function courseSchema(course: {
  name: string;
  slug: string;
  summary: string;
  duration: string | null;
  level?: string;
  modules?: ReadonlyArray<string>;
  outcomes?: ReadonlyArray<string>;
  prerequisites?: string;
  whoFor?: string;
  image?: string;
}) {
  const iso = isoDuration(course.duration);
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": absoluteUrl(`/courses/${course.slug}#course`),
    name: course.name,
    description: course.summary,
    url: absoluteUrl(`/courses/${course.slug}`),
    ...(course.image ? { image: absoluteUrl(course.image) } : {}),
    provider: orgRef(),
    inLanguage: [...LANGUAGE_CODES],
    ...(course.level ? { educationalLevel: course.level } : {}),
    ...(course.prerequisites ? { coursePrerequisites: course.prerequisites } : {}),
    ...(course.whoFor ? { audience: { "@type": "EducationalAudience", audienceType: course.whoFor } } : {}),
    ...(course.outcomes?.length ? { teaches: [...course.outcomes] } : {}),
    ...(course.modules?.length
      ? { syllabusSections: course.modules.map((m) => ({ "@type": "Syllabus", name: m })) }
      : {}),
    ...(iso ? { timeRequired: iso } : {}),
    educationalCredentialAwarded: `Certificate from ${BUSINESS_NAME}`,
    // Paid course; the fee is quoted at the desk, so no price is published.
    offers: { "@type": "Offer", category: "Paid", url: absoluteUrl(`/courses/${course.slug}`) },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: centrePlace(),
      // courseWorkload is hours of study, which the catalogue does not hold, so
      // only the calendar length is stated.
      ...(iso ? { duration: iso } : {}),
    },
  };
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function eventSchema(e: {
  title: string;
  description: string;
  startsAt: string;
  endsAt: string | null;
  venue: string | null;
  imageUrl: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.description,
    startDate: e.startsAt,
    ...(e.endsAt ? { endDate: e.endsAt } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    // Events are at the centre unless the venue names somewhere else.
    location: !e.venue || /\b(CODE|centre|center|lab|classroom)\b/i.test(e.venue) ? centrePlace(e.venue ?? undefined) : { "@type": "Place", name: e.venue, address: e.venue },
    organizer: orgRef(),
    ...(e.imageUrl ? { image: absoluteUrl(e.imageUrl) } : {}),
  };
}

/**
 * Pages that set their own `openGraph` replace the layout's object wholesale,
 * which also drops the file-based card. Spread this in to keep the image.
 */
export const OG_IMAGE: { images: { url: string; width: number; height: number; alt: string }[] } = {
  images: [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: "CODE — Computer & Digital Excellence, computer training centre in Bagdogra",
    },
  ],
};

/** A page node with honest dates — the freshness signal answer engines read. */
export function webPageSchema(p: {
  path: string;
  name: string;
  description: string;
  dateModified: string;
  datePublished?: string;
  /** schema.org type, e.g. "WebPage", "CollectionPage", "ItemPage". */
  type?: string;
  /** Path of the photo shown at the top of the page. */
  image?: string;
}) {
  const url = absoluteUrl(p.path);
  return {
    "@context": "https://schema.org",
    "@type": p.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.name,
    description: p.description,
    inLanguage: "en-IN",
    isPartOf: websiteRef(),
    about: orgRef(),
    dateModified: p.dateModified,
    ...(p.datePublished ? { datePublished: p.datePublished } : {}),
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(p.image ?? "/opengraph-image") },
  };
}

/** Guide pages: Article with the organisation as author and publisher. */
export function articleSchema(a: {
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
  /** Courses the article is about. */
  aboutCourses?: ReadonlyArray<{ name: string; slug: string }>;
  /** Path of a real photo from the centre. */
  image?: string;
}) {
  const url = absoluteUrl(a.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: a.headline,
    description: a.description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "en-IN",
    datePublished: a.published,
    dateModified: a.updated,
    author: orgRef(),
    publisher: orgRef(),
    image: [absoluteUrl("/opengraph-image"), ...(a.image ? [absoluteUrl(a.image)] : [])],
    isPartOf: websiteRef(),
    ...(a.aboutCourses?.length
      ? { about: a.aboutCourses.map((c) => ({ "@type": "Thing", name: c.name, url: absoluteUrl(`/courses/${c.slug}`) })) }
      : {}),
  };
}

/** Glossary: one DefinedTermSet, each term a DefinedTerm with its own anchor. */
export function definedTermSetSchema(terms: ReadonlyArray<{ id: string; term: string; aka?: ReadonlyArray<string>; definition: string }>) {
  const url = absoluteUrl("/glossary");
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#terms`,
    name: "Computer course glossary — CODE, Bagdogra",
    url,
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${t.id}`,
      name: t.term,
      ...(t.aka?.length ? { alternateName: [...t.aka] } : {}),
      description: t.definition,
      inDefinedTermSet: { "@id": `${url}#terms` },
    })),
  };
}

/** "0:15" → "PT15S". */
function isoClipLength(text: string): string {
  const [m, sec] = text.split(":").map(Number);
  return `PT${m ? `${m}M` : ""}${sec}S`;
}

/** The gallery: every photo as an ImageObject and every clip as a VideoObject. */
export function gallerySchema(
  items: ReadonlyArray<{ src: string; width: number; height: number; alt: string; caption?: string | null; video?: string; length?: string; published?: string }>,
) {
  const url = absoluteUrl("/gallery");
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${url}#gallery`,
    url,
    name: "Inside CODE computer centre, Bagdogra",
    isPartOf: websiteRef(),
    about: orgRef(),
    image: items
      .filter((i) => !i.video)
      .map((i) => ({
        "@type": "ImageObject",
        contentUrl: absoluteUrl(i.src),
        width: i.width,
        height: i.height,
        description: i.alt,
        ...(i.caption ? { caption: i.caption } : {}),
      })),
    video: items.flatMap((i) =>
      i.video && i.published
        ? [
            {
              "@type": "VideoObject",
              name: `${i.caption ?? "Class video"} at CODE, Bagdogra`,
              description: i.alt,
              thumbnailUrl: absoluteUrl(i.src),
              contentUrl: absoluteUrl(i.video),
              uploadDate: i.published,
              ...(i.length ? { duration: isoClipLength(i.length) } : {}),
              publisher: orgRef(),
            },
          ]
        : [],
    ),
  };
}
