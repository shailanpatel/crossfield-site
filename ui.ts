const base =
  "inline-flex min-h-12 items-center justify-center gap-2 px-7 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.16em] t-quiet disabled:cursor-not-allowed";

export const btn = {
  /** Filled, for light backgrounds. */
  primary: `${base} bg-forest text-ivory border border-forest hover:bg-moss hover:border-moss`,
  /** Outlined, for light backgrounds. */
  secondary: `${base} border border-forest text-forest hover:bg-forest hover:text-ivory`,
  /** Filled, for dark backgrounds. */
  onDark: `${base} bg-ivory text-forest border border-ivory hover:bg-stone hover:border-stone`,
  /** Outlined, for dark backgrounds. */
  onDarkOutline: `${base} border border-ivory/60 text-ivory hover:border-ivory hover:bg-ivory/10`,
  disabled: `${base} border border-stone bg-stone/50 text-ink/70`,
};

export const container = "mx-auto w-full max-w-[1280px] px-6 md:px-10";
