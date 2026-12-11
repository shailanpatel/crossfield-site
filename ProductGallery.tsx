"use client";

import { useState } from "react";
import type { ProductImage } from "@/lib/commerce/types";
import { Placeholder } from "./Placeholder";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [active, setActive] = useState(0);
  const current = images[active];

  return (
    <div>
      <Placeholder
        label={current.label}
        alt={current.alt}
        width={current.width}
        height={current.height}
        tone="stone"
        caption="Image placeholder"
      />
      <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Gallery views">
        {images.map((img, i) => (
          <li key={img.id}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Show placeholder: ${img.label}`}
              className={`block w-full border t-quiet ${i === active ? "border-forest" : "border-stone hover:border-moss"}`}
            >
              <Placeholder label="" caption="" alt="" width={4} height={5} tone={i === active ? "moss" : "stone"} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
