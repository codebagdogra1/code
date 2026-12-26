// Drawings for the four things parents ask. Same hand as GuideArt: navy line,
// one orange idea, and the idea replays when the row is pointed at (`s-live`).
const ICONS = {
  practice: (
    <>
      <rect x="8" y="10" width="48" height="32" rx="4" fill="#fff" />
      <path d="M32 42v9M21 53h22" />
      <path className="g-draw" pathLength={1} stroke="var(--s-accent)" d="m19 20 7 6-7 6" />
      <path className="g-draw" pathLength={1} style={{ animationDelay: "150ms" }} stroke="var(--s-accent)" d="M31 32h13" />
    </>
  ),
  noticed: (
    <>
      <circle cx="24" cy="26" r="9" fill="#fff" />
      <path fill="#fff" d="M8 54c1-10 7-15 16-15s15 5 16 15z" />
      <path className="g-pop" fill="var(--s-accent)" stroke="var(--s-accent)" d="M38 9h18v13H46l-5 5v-5h-3z" />
      <path className="g-draw" pathLength={1} style={{ animationDelay: "200ms" }} stroke="#fff" d="m43 15 3 3 6-6" />
    </>
  ),
  fee: (
    <>
      <path fill="#fff" d="M14 7h36v50l-6-4-6 4-6-4-6 4-6-4-6 4z" />
      <path className="g-draw" pathLength={1} stroke="var(--s-accent)" d="M24 17h16M24 24h16M24 17c11 0 11 14 0 14l11 11" />
    </>
  ),
  certificate: (
    <>
      <rect x="6" y="11" width="52" height="36" rx="3" fill="#fff" />
      <path d="M15 21h26M15 29h16" />
      <g className="g-pop">
        <path fill="var(--s-accent)" stroke="var(--s-accent)" d="M40 40v17l5-4 5 4V40z" />
        <circle cx="45" cy="36" r="7.5" fill="#fff" stroke="var(--s-accent)" />
      </g>
    </>
  ),
};

export type ParentIconName = keyof typeof ICONS;

export function ParentIcon({ name }: { name: ParentIconName }) {
  return (
    <span aria-hidden className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-[var(--s-sky)] sm:h-20 sm:w-20">
      <svg viewBox="0 0 64 64" className="h-11 w-11 sm:h-14 sm:w-14" fill="none" stroke="var(--s-ink)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </svg>
    </span>
  );
}
