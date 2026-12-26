import { AREAS_SERVED, LANDMARKS, directionsLink, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

// Where each landmark lies from the centre, west to east along the highway, in
// km. The airport is to the south, so it hangs below the line.
const EAST: Record<string, number> = {
  "Naxalbari": -12,
  "Bagdogra railway station": -1.5,
  "Matigara": 5,
  "Siliguri Junction": 10,
};
const x = (km: number) => 0.8 + ((km + 12) / 22) * 98.4;
const HERE = x(0);

const PLACES = LANDMARKS.map((l) => ({ ...l, km: EAST[l.name] ?? null }));
const WEST_TO_EAST = [...PLACES].sort((a, b) => (a.km ?? 0.5) - (b.km ?? 0.5));

/** "How far is it?" answered to scale; every place opens the route from there. */
export function HowFar() {
  return (
    <div>
      <h3 className="text-3xl leading-tight sm:text-4xl">How far is CODE from you?</h3>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">
        Choose your place to see the route in Google Maps. Buses, autos and bikes reach the centre from all of these.
      </p>

      {/* Wide screens: one line, drawn to scale */}
      <ul className="relative mt-12 hidden h-60 lg:block">
        <li aria-hidden className="absolute top-20 h-1 rounded-full bg-[var(--s-line-2)]" style={{ left: `${x(-12)}%`, right: `${100 - x(10)}%` }} />
        {PLACES.map((p) => (
          <Place key={p.name} {...p} />
        ))}
        <li className="absolute top-20" style={{ left: `${HERE}%` }}>
          <span className="absolute -top-20 left-0 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[var(--s-ink)] px-5 py-2.5 text-lg font-bold text-white">CODE, Bagdogra</span>
          <span aria-hidden className="absolute -top-8 left-0 h-8 w-1 -translate-x-1/2 bg-[var(--s-ink)]" />
          <span aria-hidden className="absolute left-0 top-0.5 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[6px] border-[var(--s-ink)] bg-white" />
        </li>
      </ul>

      {/* Phones and tablets: the same line, top to bottom */}
      <ul className="relative mt-8 lg:hidden">
        <li aria-hidden className="absolute bottom-7 left-[9px] top-7 w-0.5 bg-[var(--s-line-2)]" />
        {WEST_TO_EAST.map((p) => (
          <li key={p.name} className="s-place relative">
            {/* CODE sits between the station to the west and the airport beside it. */}
            {p.km === null && (
              <p className="flex min-h-14 items-center gap-4 border-b border-[var(--s-line)] py-3 text-lg font-bold text-[var(--s-ink)]">
                <span aria-hidden className="relative h-5 w-5 shrink-0 rounded-full bg-[var(--s-accent)] ring-4 ring-[var(--s-accent-tint)]" />
                CODE is here
              </p>
            )}
            <a href={directionsLink(p.name)} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-4 border-b border-[var(--s-line)] py-3">
              <span aria-hidden className="s-dot relative h-5 w-5 shrink-0 rounded-full border-4 border-[var(--s-ink)] bg-white" />
              <span className="flex-1 font-semibold text-[var(--s-ink)]">{p.name}</span>
              <span>{p.distance}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 grid gap-8 border-t border-[var(--s-line)] pt-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h4 className="text-xl">Students come from</h4>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {AREAS_SERVED.map((a) => (
              <li key={a}>
                <a
                  href={directionsLink(a)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Route from ${a} to CODE in Google Maps`}
                  className="inline-flex min-h-11 items-center rounded-lg border border-[var(--s-line-2)] bg-white px-4 font-semibold text-[var(--s-ink)] transition-colors hover:border-[var(--s-ink)] hover:bg-[var(--s-ink)] hover:text-white"
                >
                  {a}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={directionsLink()} target="_blank" rel="noopener noreferrer" className="s-btn">
            Route from where I am
          </a>
          <a href={whatsappLink("a batch time that suits my travel")} target="_blank" rel="noopener noreferrer" className="s-btn s-btn--outline">
            <WhatsAppIcon /> Ask about batch times
          </a>
        </div>
      </div>
      <p className="mt-6 text-sm text-[var(--s-muted)]">Straight-line distances, so the road is a little longer.</p>
    </div>
  );
}

function Place({ name, distance, km }: { name: string; distance: string; km: number | null }) {
  const link = { href: directionsLink(name), target: "_blank", rel: "noopener noreferrer" };
  const label = (
    <>
      <span className="block whitespace-nowrap text-lg font-semibold text-[var(--s-ink)] underline-offset-4 group-hover:underline">{name}</span>
      <span className="block whitespace-nowrap">{distance}</span>
    </>
  );
  const dot = "s-dot absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[var(--s-ink)] bg-white transition-colors";

  if (km === null) {
    return (
      <li className="s-place">
        <span aria-hidden className="absolute top-20 h-28 w-1 -translate-x-1/2 bg-[var(--s-line-2)]" style={{ left: `${HERE}%` }} />
        <span aria-hidden className="s-way s-way--down absolute top-20 h-28 w-1 origin-bottom bg-[var(--s-accent)]" style={{ left: `calc(${HERE}% - 2px)` }} />
        <a {...link} className="group absolute top-44 pl-6" style={{ left: `${HERE}%` }}>
          <span aria-hidden className={`${dot} left-0 top-4`} />
          {label}
        </a>
      </li>
    );
  }
  const at = x(km);
  // Labels stay inside the page at both ends, and clear of CODE next door.
  const align = km === -12 ? "text-left -ml-2.5" : km === 10 || km === -1.5 ? "-translate-x-full text-right ml-2.5" : "-translate-x-1/2 text-center";
  return (
    <li className="s-place">
      <span
        aria-hidden
        className={`s-way absolute top-20 h-1 bg-[var(--s-accent)] ${km < 0 ? "origin-left" : "origin-right"}`}
        style={{ left: `${Math.min(at, HERE)}%`, width: `${Math.abs(HERE - at)}%` }}
      />
      <span aria-hidden className={`${dot} top-[5.125rem]`} style={{ left: `${at}%` }} />
      <a {...link} className={`group absolute top-[4.25rem] pt-9 ${align}`} style={{ left: `${at}%` }}>
        {label}
      </a>
    </li>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--s-accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
