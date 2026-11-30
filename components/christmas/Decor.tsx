// Larger Christmas decorations: a string of warm fairy lights and hanging
// baubles. Purely decorative (aria-hidden, pointer-events-none); loops use
// animate-twinkle / animate-sway, so the pause toggle and reduced motion
// stop them (see app/globals.css).
import { cn } from "@/libs/utils";

/* ------------------------------------------------------------------ */
/* Fairy lights                                                        */
/* ------------------------------------------------------------------ */

// Mostly warm white, with gold and the odd cranberry bulb.
const BULBS = [
  { core: "#FFF4D6", glow: "rgba(255, 214, 140, 0.85)" },
  { core: "#FFD27A", glow: "rgba(242, 177, 60, 0.85)" },
  { core: "#FFF4D6", glow: "rgba(255, 214, 140, 0.85)" },
  { core: "#F08A8F", glow: "rgba(214, 70, 80, 0.8)" },
];

/**
 * A wire hung in `swags` loops across its parent's full width, with bulbs
 * along each loop. The wire is an SVG stretched horizontally; the bulbs are
 * positioned on the same curve in % (x) and px (y), so they never distort.
 */
export function FairyLights({
  swags = 6,
  sag = 22,
  bulbsPerSwag = 3,
  className,
}: {
  swags?: number;
  sag?: number;
  bulbsPerSwag?: number;
  className?: string;
}) {
  const top = 3;
  const height = top + sag + 22;
  const w = 1000 / swags;
  const wire = Array.from({ length: swags })
    .map((_, i) => {
      const x0 = i * w;
      return `${i === 0 ? `M0 ${top}` : ""} Q ${x0 + w / 2} ${top + 2 * sag} ${x0 + w} ${top}`;
    })
    .join(" ");

  const bulbs: { x: number; y: number; i: number }[] = [];
  for (let s = 0; s < swags; s++) {
    for (let b = 1; b <= bulbsPerSwag; b++) {
      const t = b / (bulbsPerSwag + 1);
      // Symmetric quadratic curve: x is linear in t, y = top + 4·sag·t(1−t).
      bulbs.push({
        x: ((s + t) * w) / 10,
        y: top + 4 * sag * t * (1 - t),
        i: bulbs.length,
      });
    }
  }

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-x-0", className)}
      style={{ height }}
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 1000 ${height}`}
        preserveAspectRatio="none"
      >
        <path
          d={wire}
          fill="none"
          stroke="#2A3326"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {bulbs.map(({ x, y, i }) => {
        const c = BULBS[i % BULBS.length];
        return (
          <span
            key={i}
            className="absolute flex -translate-x-1/2 flex-col items-center"
            style={{ left: `${x}%`, top: y - 1 }}
          >
            {/* socket */}
            <span className="h-[5px] w-[6px] rounded-[1px] bg-[#2A3326]" />
            <span
              className="block h-[14px] w-[9px] animate-twinkle rounded-[50%_50%_50%_50%/40%_40%_60%_60%]"
              style={{
                background: `radial-gradient(circle at 50% 35%, #fff 0%, ${c.core} 45%, ${c.core} 100%)`,
                boxShadow: `0 0 8px 2px ${c.glow}, 0 0 22px 6px ${c.glow.replace(/[\d.]+\)$/, "0.25)")}`,
                animationDelay: `${((i * 0.37) % 3.2).toFixed(2)}s`,
                animationDuration: `${2.6 + ((i * 0.53) % 1.8)}s`,
              }}
            />
          </span>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hanging baubles                                                     */
/* ------------------------------------------------------------------ */

type Tone = "gold" | "berry" | "pine";

const TONES: Record<Tone, { light: string; mid: string; dark: string }> = {
  gold: { light: "#FBEFC4", mid: "#D4AE4A", dark: "#6E5210" },
  berry: { light: "#F0A0A5", mid: "#A3343C", dark: "#3E0E13" },
  pine: { light: "#9DB58F", mid: "#3F5537", dark: "#0F150D" },
};

export type BaubleSpec = {
  /** Horizontal position inside the group, in %. */
  x: number;
  /** Thread length in px. */
  thread: number;
  /** Ball diameter in px. */
  size: number;
  tone: Tone;
  /** Gold band around a pine or berry ball. */
  band?: boolean;
  delay?: number;
};

function Ball({ size, tone, band, id }: { size: number; tone: Tone; band?: boolean; id: string }) {
  const t = TONES[tone];
  return (
    <svg width={size} height={size + 8} viewBox="0 0 40 48" className="block">
      <defs>
        <radialGradient id={id} cx="35%" cy="55%" r="70%">
          <stop offset="0%" stopColor={t.light} />
          <stop offset="45%" stopColor={t.mid} />
          <stop offset="100%" stopColor={t.dark} />
        </radialGradient>
      </defs>
      {/* cap + loop */}
      <circle cx="20" cy="2.5" r="2.2" fill="none" stroke="#C9A23A" strokeWidth="1.2" />
      <rect x="15" y="4.5" width="10" height="5" rx="1.2" fill="#C9A23A" />
      <rect x="15" y="4.5" width="10" height="1.6" fill="#E5CB82" />
      <circle cx="20" cy="28" r="19" fill={`url(#${id})`} />
      {band && (
        <path
          d="M2.6 25 C 12 30, 28 30, 37.4 25 L 37.8 29.5 C 28 34.5, 12 34.5, 2.2 29.5 Z"
          fill="#C9A23A"
          opacity="0.9"
        />
      )}
      {/* highlight */}
      <ellipse cx="13" cy="19" rx="5" ry="3.2" fill="#fff" opacity="0.45" transform="rotate(-30 13 19)" />
    </svg>
  );
}

/**
 * Baubles hanging on fine gold threads from the top of the group, each
 * swaying gently on its own rhythm.
 */
export function HangingBaubles({
  items,
  className,
  idPrefix,
}: {
  items: BaubleSpec[];
  className?: string;
  /** Unique per instance on a page (SVG gradient ids). */
  idPrefix: string;
}) {
  const height = Math.max(...items.map((b) => b.thread + b.size + 12));
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute", className)}
      style={{ height }}
    >
      {items.map((b, i) => (
        <div
          key={i}
          className="absolute top-0 flex origin-top -translate-x-1/2 animate-sway flex-col items-center drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]"
          style={{
            left: `${b.x}%`,
            animationDelay: `${b.delay ?? i * -1.3}s`,
            animationDuration: `${5 + (i % 3) * 1.4}s`,
          }}
        >
          <span
            className="block w-px bg-gradient-to-b from-gold/20 to-gold/70"
            style={{ height: b.thread }}
          />
          <Ball size={b.size} tone={b.tone} band={b.band} id={`${idPrefix}-${i}`} />
        </div>
      ))}
    </div>
  );
}
