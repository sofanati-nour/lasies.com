// Shared Christmas motifs: fine-line, gilded, botanical. Use them sparingly:
// one motif per section at most, never as wallpaper. All are decorative
// (aria-hidden) and inherit color via currentColor.
import { cn } from "@/libs/utils";

type MotifProps = { className?: string; size?: number };

/** A single fir sprig with two berries. Horizontal, ~2.4:1. */
export function FirSprig({ className, size = 96 }: MotifProps) {
  return (
    <svg
      viewBox="0 0 120 50"
      width={size}
      height={(size * 50) / 120}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <path d="M6 30 C 40 26, 76 24, 112 18" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 14 + i * 10.5;
        const y = 29.5 - i * 1.2;
        return (
          <g key={i}>
            <path d={`M${x} ${y} l 9 -11`} />
            <path d={`M${x} ${y} l 9 9`} />
          </g>
        );
      })}
      <circle cx="30" cy="38" r="3.2" className="fill-berry stroke-none" />
      <circle cx="37" cy="41" r="2.6" className="fill-berry-light stroke-none" />
    </svg>
  );
}

/** Eight-pointed gilded star, like a straw/brass ornament. */
export function GildedStar({ className, size = 20 }: MotifProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12 0 L13.4 8.6 L20.5 3.5 L15.4 10.6 L24 12 L15.4 13.4 L20.5 20.5 L13.4 15.4 L12 24 L10.6 15.4 L3.5 20.5 L8.6 13.4 L0 12 L8.6 10.6 L3.5 3.5 L10.6 8.6 Z" />
    </svg>
  );
}

/** Fine six-armed snowflake (outline). */
export function Snowflake({ className, size = 18 }: MotifProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 12 12)`}>
          <path d="M12 2 V22" />
          <path d="M9.5 4.5 L12 7 L14.5 4.5" />
          <path d="M9.5 19.5 L12 17 L14.5 19.5" />
        </g>
      ))}
    </svg>
  );
}

/** Hanging bauble on a thread. Vertical. */
export function Bauble({ className, size = 28 }: MotifProps) {
  return (
    <svg
      viewBox="0 0 24 40"
      width={size}
      height={(size * 40) / 24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
      className={className}
      aria-hidden
    >
      <path d="M12 0 V12" />
      <rect x="9" y="12" width="6" height="4" rx="1" fill="currentColor" />
      <circle cx="12" cy="27" r="11" />
      <path d="M2 25 C 8 29, 16 29, 22 25" opacity={0.6} />
    </svg>
  );
}

/**
 * Section divider: hairline – star – hairline. Use between sections or
 * under a heading, e.g. <FestiveDivider className="text-gold" />.
 */
export function FestiveDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center justify-center gap-4", className)}
      aria-hidden
    >
      <span className="h-px w-16 bg-current opacity-50" />
      <GildedStar size={14} />
      <span className="h-px w-16 bg-current opacity-50" />
    </div>
  );
}
