// Native <details> — works without JavaScript, keyboard accessible by default.
// Each question is a real heading so search and answer engines can treat every
// Q&A pair as a self-contained passage.
export function Faq({ items }: { items: ReadonlyArray<{ q: string; a: string }> }) {
  return (
    <div className="divide-y divide-[var(--s-line)] rounded-[var(--s-radius)] border border-[var(--s-line)] bg-white">
      {items.map((item, i) => (
        <details key={item.q} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[var(--s-ink)] [&::-webkit-details-marker]:hidden">
            <h3 className="m-0 font-[inherit] text-lg font-semibold leading-snug tracking-normal">{item.q}</h3>
            <span
              aria-hidden
              className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-[var(--s-paper-2)] text-[var(--s-ink)]"
            >
              <svg className="transition-transform group-open:rotate-45" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="px-5 pb-5 leading-relaxed text-[var(--s-body)]">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
