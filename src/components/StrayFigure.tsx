import type { Stray } from "@/src/content/site";

const INK = "#2b1b4d";

/**
 * One animal on the wall, drawn from its `look`. Asleep the head sinks and the eyes are closed; awake it looks at
 * the chosen one (`gaze` -1 left, 1 right), and the chosen one looks at you (0). The ledge is part of the drawing,
 * so neighbouring figures share one wall and the tails can hang over it.
 */
export function StrayFigure({ stray, awake, gaze }: { stray: Stray; awake: boolean; gaze: -1 | 0 | 1 }) {
  const { coat, shade, belly, ears, marking } = stray.look;
  const cat = stray.species === "katze";
  return (
    <svg viewBox="0 0 120 178" aria-hidden="true" className="stray" data-awake={awake}>
      <rect x="-1" y="132" width="122" height="46" fill="var(--color-kerb)" />
      <rect x="-1" y="132" width="122" height="9" fill="var(--color-kerb-edge)" />
      {/* tail, over the ledge */}
      <path d={cat ? "M84 128 C104 128 100 146 99 156 C98 168 108 170 110 162" : "M86 126 C100 126 101 140 97 152"} fill="none" stroke={marking === "keine" ? shade : coat} strokeWidth={cat ? 8 : 11} strokeLinecap="round" />
      {/* body */}
      <path d="M28 134 C20 102 38 74 60 74 C82 74 100 102 92 134 Z" fill={coat} />
      <path d="M45 134 C40 108 48 88 60 88 C72 88 80 108 75 134 Z" fill={belly} />
      <path d="M60 112 V134" stroke={INK} strokeOpacity="0.35" strokeWidth="2" />
      <ellipse cx="49" cy="133" rx="11" ry="6.5" fill={marking === "fleck" ? belly : coat} />
      <ellipse cx="71" cy="133" rx="11" ry="6.5" fill={marking === "fleck" ? belly : coat} />
      {marking === "streifen" ? <path d="M30 112 l11 3 M29 122 l11 2 M90 112 l-11 3 M91 122 l-11 2" stroke={shade} strokeWidth="5" strokeLinecap="round" /> : null}
      <g className="stray-head">
        {/* ears */}
        {ears === "spitz" ? (
          <>
            <path d={cat ? "M29 42 L29 12 L53 27 Z" : "M30 42 L27 4 L52 25 Z"} fill={shade} stroke={shade} strokeWidth="5" strokeLinejoin="round" />
            <path d={cat ? "M91 42 L91 12 L67 27 Z" : "M90 42 L93 4 L68 25 Z"} fill={shade} stroke={shade} strokeWidth="5" strokeLinejoin="round" />
          </>
        ) : null}
        <ellipse cx="60" cy="50" rx={cat ? 36 : 33} ry="30" fill={coat} />
        {marking === "fleck" ? <path d="M60 22 C86 18 96 36 93 54 C84 66 66 64 63 50 C62 40 60 30 60 22 Z" fill={shade} /> : null}
        {marking === "streifen" ? <path d="M60 22 V34 M50 24 L52 34 M70 24 L68 34" stroke={shade} strokeWidth="5" strokeLinecap="round" /> : null}
        {ears === "schlappohr" ? (
          <>
            <path d="M34 26 C14 26 10 52 18 70 C30 72 36 50 38 34 Z" fill={shade} />
            <path d="M86 26 C106 26 110 52 102 70 C90 72 84 50 82 34 Z" fill={shade} />
          </>
        ) : null}
        {ears === "kippohr" ? (
          <>
            <path d="M33 34 C20 8 36 4 52 24 Z" fill={coat} />
            <path d="M24 18 C18 30 22 38 32 36 C36 28 34 20 24 18 Z" fill={shade} />
            <path d="M87 34 C100 8 84 4 68 24 Z" fill={shade} />
          </>
        ) : null}
        {/* muzzle */}
        <ellipse cx="60" cy={cat ? 63 : 64} rx={cat ? 14 : 18} ry={cat ? 10 : 14} fill={marking === "fleck" ? "#ffffff" : belly} />
        {marking === "maske" ? <path d="M60 24 C55 34 55 48 57 56 H63 C65 48 65 34 60 24 Z" fill={belly} /> : null}
        <path d={cat ? "M55 57 H65 L60 62.5 Z" : "M52 55 H68 C68 62 63 65 60 65 C57 65 52 62 52 55 Z"} fill={cat ? "#e8647f" : INK} />
        <path d={cat ? "M60 62 V65 M60 65 C57 70 52 69 51 66 M60 65 C63 70 68 69 69 66" : "M60 65 V70 M60 70 C56 75 50 73 49 70 M60 70 C64 75 70 73 71 70"} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        {cat ? <path d="M38 62 L18 59 M38 67 L20 70 M82 62 L102 59 M82 67 L100 70" stroke={INK} strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" /> : null}
        {/* eyes */}
        {[44, 76].map((x) =>
          awake ? (
            <g key={x}>
              <ellipse cx={x} cy="47" rx="8.5" ry="9.5" fill="#ffffff" stroke={INK} strokeWidth="1.5" />
              <circle className="stray-pupil" cx={x} cy="48" r="5.5" fill={INK} style={{ transform: `translateX(${gaze * 2.6}px)` }} />
              <circle cx={x + 2 + gaze * 2} cy="45" r="1.8" fill="#ffffff" />
            </g>
          ) : (
            <path key={x} d={`M${x - 8} 48 Q${x} 54 ${x + 8} 48`} fill="none" stroke={stray.look.coat === "#3f3a55" || (marking === "fleck" && x > 60) ? "#ffffff" : INK} strokeWidth="2.5" strokeLinecap="round" />
          ),
        )}
      </g>
    </svg>
  );
}
