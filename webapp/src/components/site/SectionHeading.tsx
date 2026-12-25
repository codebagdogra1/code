export function SectionHeading({
  title,
  lead,
  align = "left",
  as: Heading = "h2",
}: {
  title: string;
  lead?: string;
  align?: "left" | "center";
  /** Use "h1" for the page title; every page must have exactly one. */
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Heading className={Heading === "h1" ? "text-4xl leading-[1.08] sm:text-5xl xl:text-6xl" : "text-3xl leading-tight sm:text-4xl"}>{title}</Heading>
      {lead && <p className="mt-4 text-lg leading-relaxed text-[var(--s-body)]">{lead}</p>}
    </div>
  );
}
