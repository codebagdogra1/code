import Image from "next/image";

// What a family is handed after every payment, on the brand's navy. Same fields
// as the receipt the desk prints (/admin/receipts/payment), with the figures
// left blank so nobody reads a price into it.
const BLANK = "₹ •,•••";

export function SampleReceipt() {
  return (
    <figure className="relative isolate flex h-full flex-col items-center justify-center overflow-hidden rounded-xl bg-[var(--s-ink)] px-5 py-12 sm:px-10 sm:py-14">
      <span aria-hidden className="s-ring -right-40 -top-40 w-[34rem]" />
      <div className="w-full max-w-sm -rotate-2 transition-transform duration-500 hover:rotate-0 motion-reduce:transition-none">
        <div className="s-receipt text-[var(--s-ink)]">
          <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6">
            <div>
              <Image src="/logo.png" alt="CODE" width={272} height={99} sizes="110px" className="h-10 w-auto" />
              <p className="mt-2 text-sm text-[var(--s-muted)]">Lokenath Nagar Road, Bagdogra</p>
            </div>
            <p className="shrink-0 rounded-md border-2 border-[var(--s-accent)] px-2.5 py-0.5 font-bold text-[var(--s-accent-text)]">Sample</p>
          </div>
          <dl className="mx-6 border-t-2 border-dashed border-[var(--s-line-2)] py-4">
            <Row label="Receipt no. and date" value="Printed" />
            <Row label="Student and course" value="In full" />
            <Row label="Month paid for" value="Month 1" />
          </dl>
          <div className="mx-6 flex items-baseline justify-between gap-4 rounded-md bg-[var(--s-sky)] px-4 py-3 text-lg font-bold">
            <span>Amount received</span>
            <span>{BLANK}</span>
          </div>
          <dl className="mx-6 pb-6 pt-4">
            <Row label="Total fee" value={BLANK} />
            <Row label="Paid to date" value={BLANK} />
            <Row label="Balance due" value={BLANK} strong />
          </dl>
        </div>
      </div>
      <figcaption className="mt-9 max-w-sm text-center text-lg leading-relaxed text-white">
        A printed receipt for every payment: what you paid, what you have paid so far and what is left.
      </figcaption>
    </figure>
  );
}

function Row({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-1 ${strong ? "font-bold" : ""}`}>
      <dt className={strong ? "" : "text-[var(--s-body)]"}>{label}</dt>
      <dd className="shrink-0">{value}</dd>
    </div>
  );
}
