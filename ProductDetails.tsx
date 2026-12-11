"use client";

import { useState } from "react";
import { cartActions } from "@/lib/cart";
import { formatPrice } from "@/lib/commerce/format";
import type { Product } from "@/lib/commerce/types";
import { btn } from "./ui";

export function ProductDetails({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  return (
    <div>
      <p className="label text-moss">Concept, in development</p>
      <h1 className="h2 mt-3">{product.title}</h1>
      <p className="mt-4 text-2xl tabular-nums">
        {formatPrice(product.priceCents, product.currency)}{" "}
        <span className="text-sm text-ink/75">indicative, not a live offer</span>
      </p>
      <p className="mt-6 max-w-prose text-lg">{product.description}</p>

      <section aria-labelledby="features-title" className="mt-10">
        <h2 id="features-title" className="label">
          Intended features, to be validated
        </h2>
        <ul className="mt-4 divide-y divide-stone border-y border-stone">
          {product.intendedFeatures.map((f) => (
            <li key={f} className="py-3">
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink/75">
          Dimensions, materials and performance have not been specified or verified.
        </p>
      </section>

      <section aria-labelledby="colorways-title" className="mt-10">
        <h2 id="colorways-title" className="label">
          Proposed colorways
        </h2>
        <ul className="mt-4 flex gap-3">
          {product.proposedVariants.map((v) => (
            <li key={v.id} className="border border-stone px-4 py-2 text-sm">
              {v.title}
              <span className="ml-2 text-ink/75">proposed</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink/75">Colorways are proposals only and are not available inventory.</p>
      </section>

      <div className="mt-10 border border-stone p-6">
        <button type="button" disabled aria-describedby="purchase-note" className={`${btn.disabled} w-full`}>
          Not yet available
        </button>
        <p id="purchase-note" className="mt-3 text-sm text-ink/80">
          This product is a concept. It cannot be purchased, reserved or pre-ordered, and no order will be taken.
        </p>
        <hr className="my-6 border-stone" />
        <button
          type="button"
          onClick={() => {
            cartActions.add(product);
            setAdded(true);
            cartActions.openDrawer();
          }}
          className={`${btn.secondary} w-full`}
        >
          Add to demo cart
        </button>
        <p className="mt-3 text-sm text-ink/80" aria-live="polite">
          {added
            ? "Added to the demo cart. It is for testing interactions only."
            : "A demo action for testing the cart interface. It does not reserve anything."}
        </p>
      </div>
    </div>
  );
}
