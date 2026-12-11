import { Symbol } from "./BrandMark";

interface Props {
  label: string;
  alt: string;
  width: number;
  height: number;
  tone?: "moss" | "stone" | "forest";
  className?: string;
  caption?: string;
}

const tones = {
  moss: "bg-moss text-ivory",
  stone: "bg-stone text-ink",
  forest: "bg-[#1b3328] text-ivory",
};

/**
 * Flat image placeholder with reserved dimensions (no layout shift).
 * It is labelled as a placeholder and does not depict the product.
 */
export function Placeholder({ label, alt, width, height, tone = "stone", className = "", caption }: Props) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full overflow-hidden ${tones[tone]} ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <Symbol
        size={160}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[58%] opacity-20"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-6">
        <span className="label">{label}</span>
        <span className="label opacity-80">{caption ?? "Placeholder"}</span>
      </div>
    </div>
  );
}
