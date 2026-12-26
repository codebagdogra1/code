// One drawing per guide on the home page: navy line work, one orange idea each.
// The resting drawing is complete; hovering or focusing the card replays the
// part that explains the guide (globals.css, "Guide drawings"). Decorative, so
// it is hidden from assistive tech and sits outside the card's link.
const INK = "var(--s-ink)";
const ACCENT = "var(--s-accent)";
const SOFT = "var(--s-sky-2)";
const at = (i: number, step = 60) => ({ animationDelay: `${i * step}ms` });

const ART: Record<string, React.ReactNode> = {
  // One school cap, three ways to go: office, website, shop.
  "which-computer-course-after-class-10-or-12": (
    <>
      <path d="M20 66 50 52l30 14-30 14z" fill={INK} />
      <path d="M34 74v14c9 7 23 7 32 0V74M74 69v18" />
      <path className="g-draw" pathLength={1} d="M88 66C124 66 118 28 152 28" />
      <path className="g-draw" pathLength={1} style={at(1, 90)} d="M88 70h64" />
      <path className="g-draw" pathLength={1} style={at(2, 90)} d="M88 74c36 0 30 38 64 38" />
      <g className="g-pop" style={at(3, 90)}>
        <rect x="164" y="17" width="36" height="24" rx="3" fill="#fff" />
        <path d="M175 17v-5h14v5M164 28h36" />
      </g>
      <g className="g-pop" style={at(4, 90)}>
        <rect x="164" y="57" width="36" height="26" rx="3" fill="#fff" />
        <path d="M164 65h36" />
        <path stroke={ACCENT} d="m178 70-4 4 4 4M186 70l4 4-4 4" />
      </g>
      <g className="g-pop" style={at(5, 90)}>
        <path fill="#fff" d="M168 105h30l-4 15h-22z" />
        <path d="M160 99h6l2 6" />
        <circle cx="175" cy="126" r="2.5" fill={INK} />
        <circle cx="191" cy="126" r="2.5" fill={INK} />
      </g>
    </>
  ),
  // One staircase of twelve months: DCA gets off at six, ADCA goes to the top.
  "dca-vs-adca": (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} className="g-rise" style={at(i, 40)} x={24 + i * 16} y={112 - i * 6} width="12" height={12 + i * 6} rx="1.5" fill={i < 6 ? ACCENT : INK} stroke="none" />
      ))}
      <path d="M16 124h208" />
      <g className="g-pop" style={at(6, 40)}>
        <path d="M110 76V48" />
        <text x="110" y="40" textAnchor="middle" fill={INK} stroke="none" fontSize="14" fontWeight="700">
          DCA 6 months
        </text>
      </g>
      <g className="g-pop" style={at(12, 40)}>
        <path d="M206 40V26" />
        <text x="228" y="19" textAnchor="end" fill={INK} stroke="none" fontSize="14" fontWeight="700">
          ADCA 12 months
        </text>
      </g>
    </>
  ),
  // A checklist being gone through with a magnifying glass.
  "how-to-choose-a-computer-institute-in-bagdogra": (
    <>
      <rect x="66" y="18" width="92" height="108" rx="5" fill="#fff" />
      <rect x="94" y="11" width="36" height="14" rx="3" fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path stroke={SOFT} strokeWidth="5" d={`M100 ${43 + i * 21}h${[44, 34, 42, 28][i]}`} />
          <path className="g-draw" pathLength={1} style={at(i, 120)} stroke={ACCENT} strokeWidth="3" d={`m77 ${43 + i * 21} 5 5 9-10`} />
        </g>
      ))}
      <g className="g-scan">
        <circle cx="158" cy="88" r="18" fill={SOFT} fillOpacity="0.75" />
        <path strokeWidth="5" d="m172 102 14 14" />
      </g>
    </>
  ),
  // A program being typed, line by line.
  "learn-coding-python-c-siliguri-bagdogra": (
    <>
      <rect x="40" y="16" width="160" height="108" rx="6" fill={INK} />
      <path d="M40 34h160" stroke="#fff" strokeOpacity="0.25" />
      {[52, 62, 72].map((x) => (
        <circle key={x} cx={x} cy="25" r="2.5" fill="#fff" fillOpacity="0.5" stroke="none" />
      ))}
      <g strokeWidth="5">
        <path className="g-draw" pathLength={1} stroke="#ff8a66" d="M56 50h30" />
        <path className="g-draw" pathLength={1} style={at(1, 110)} stroke="#fff" d="M96 50h54" />
        <path className="g-draw" pathLength={1} style={at(2, 110)} stroke="#fff" d="M70 68h40" />
        <path className="g-draw" pathLength={1} style={at(3, 110)} stroke="#a9bcf5" d="M120 68h52" />
        <path className="g-draw" pathLength={1} style={at(4, 110)} stroke="#a9bcf5" d="M70 86h62" />
        <path className="g-draw" pathLength={1} style={at(5, 110)} stroke="#ff8a66" d="M56 104h22" />
      </g>
      <path className="g-blink" stroke="#fff" strokeWidth="3" d="M90 98v12" />
    </>
  ),
  // Rows of a sheet turning into a chart.
  "excel-skills-for-office-jobs": (
    <>
      <rect x="22" y="22" width="104" height="96" rx="4" fill="#fff" />
      <path fill={SOFT} stroke="none" d="M23 23h102v18H23z" />
      <path strokeWidth="1.5" d="M22 41h104M22 60h104M22 79h104M22 98h104M57 22v96M91 22v96" />
      <rect className="g-pop" x="91" y="98" width="35" height="20" fill="#fff" stroke={ACCENT} strokeWidth="3" />
      <path d="M146 118h74" />
      {[34, 52, 44, 78].map((h, i) => (
        <rect key={i} className="g-rise" style={at(i + 2, 80)} x={151 + i * 17} y={118 - h} width="12" height={h} rx="1.5" fill={i === 3 ? ACCENT : INK} stroke="none" />
      ))}
    </>
  ),
  // Debit and credit settling into balance.
  "tally-and-accounting-course-siliguri-bagdogra": (
    <>
      <path d="M120 34v84M92 120h56" strokeWidth="4" />
      <g className="g-tilt">
        <path d="M54 34h132" strokeWidth="4" />
        <path d="M54 34 34 78M54 34l20 44M186 34l-20 44M186 34l20 44" strokeWidth="1.5" />
        <path fill="#fff" d="M30 78h48c-3 13-12 18-24 18s-21-5-24-18zM162 78h48c-3 13-12 18-24 18s-21-5-24-18z" />
        <circle cx="54" cy="64" r="12" fill={ACCENT} stroke="none" />
        <path stroke="#fff" d="M49.5 58h9M49.5 62h9M51 58c6 0 6 7 0 7l5 5.5" strokeWidth="1.75" />
        <path fill="#fff" d="M176 52h20v24h-20z" />
        <path d="M180 59h12M180 65h12M180 71h7" strokeWidth="1.75" />
      </g>
      <circle cx="120" cy="32" r="6" fill={INK} />
    </>
  ),
};

export function GuideArt({ slug }: { slug: string }) {
  if (!ART[slug]) return null;
  return (
    <div aria-hidden className="bg-[var(--s-sky)] px-5 py-4">
      <svg viewBox="0 0 240 136" className="mx-auto block h-40 w-full" fill="none" stroke={INK} strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        {ART[slug]}
      </svg>
    </div>
  );
}
