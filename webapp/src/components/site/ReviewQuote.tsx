import type { GoogleReview } from "@/lib/google-reviews";
import { GoogleG } from "@/components/site/GoogleBadge";

// A piece of a student's Google review with their name and a link to the
// original. `excerpt` must be word for word from the review; if it isn't, the
// whole review is shown instead.
export function ReviewQuote({ review, excerpt }: { review: GoogleReview; excerpt: string }) {
  return (
    <figure>
      <blockquote className="text-lg leading-relaxed text-[var(--s-ink)]">&ldquo;{review.text.includes(excerpt) ? excerpt : review.text}&rdquo;</blockquote>
      <figcaption className="mt-2.5 flex items-center gap-2 text-[var(--s-body)]">
        <GoogleG size={16} />
        <span>
          <span className="font-semibold text-[var(--s-ink)]">{review.author}</span>,{" "}
          <a href={review.url} target="_blank" rel="noopener noreferrer" aria-label={`${review.author}'s review on Google`} className="underline underline-offset-4 hover:text-[var(--s-ink)]">
            Google review
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
