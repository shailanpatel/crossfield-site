type Variant = "symbol" | "horizontal" | "stacked";

interface Props {
  variant?: Variant;
  className?: string;
  /** Pixel height of the symbol. */
  size?: number;
}

/**
 * Provisional CROSSFIELD symbol. Two close vertical strokes extending down and
 * two close horizontal strokes extending right, crossing near the upper left.
 * Deliberately asymmetric. The viewBox is inset from the spec's 240x220 so the
 * round caps and stroke width are never clipped.
 */
export function Symbol({ size = 28, className = "" }: { size?: number; className?: string }) {
  const w = (232 / 210) * size;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="14 12 232 210"
      width={w}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={3.5}
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M64 18V193 M76 24V213 M20 59H211 M20 78H239" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-serif font-medium uppercase tracking-[0.34em] leading-none ${className}`}
      aria-hidden="true"
    >
      Crossfield
    </span>
  );
}

export function BrandMark({ variant = "horizontal", className = "", size }: Props) {
  if (variant === "symbol") {
    return <Symbol size={size ?? 32} className={className} />;
  }
  if (variant === "stacked") {
    return (
      <span className={`inline-flex flex-col items-center gap-4 ${className}`}>
        <Symbol size={size ?? 56} />
        <Wordmark className="text-xl" />
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Symbol size={size ?? 24} />
      <Wordmark className="text-[1.0625rem]" />
    </span>
  );
}
