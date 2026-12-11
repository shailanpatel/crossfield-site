import Link from "next/link";
import { formatPrice } from "@/lib/commerce/format";
import type { Product } from "@/lib/commerce/types";
import { Placeholder } from "./Placeholder";

export function ProductCard({ product }: { product: Product }) {
  const image = product.images[0];
  return (
    <article className="group">
      <Link href={`/products/${product.handle}`} className="block">
        <Placeholder
          label={image.label}
          alt={image.alt}
          width={image.width}
          height={image.height}
          tone="stone"
          caption="Image placeholder"
          className="t-quiet group-hover:opacity-90"
        />
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="label text-moss">In development</p>
            <h3 className="h3 mt-2">{product.title}</h3>
          </div>
          <p className="pt-1 text-right tabular-nums">
            {formatPrice(product.priceCents, product.currency)}
            <span className="block text-xs text-ink/75">Indicative, not a live offer</span>
          </p>
        </div>
      </Link>
    </article>
  );
}
