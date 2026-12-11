"use client";

import Link from "next/link";
import { cartActions, cartSubtotalCents, useCartLines } from "@/lib/cart";
import { formatPrice } from "@/lib/commerce/format";
import { EmptyState } from "./EmptyState";
import { btn } from "./ui";

/** Shared by the drawer and the /cart page. Demo only. */
export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const lines = useCartLines();

  if (lines.length === 0) {
    return (
      <EmptyState
        title="Your demo cart is empty"
        body="This cart exists only to test interactions. Nothing in it can be purchased."
        onNavigate={onNavigate}
      />
    );
  }

  const subtotal = cartSubtotalCents(lines);

  return (
    <div>
      <ul className="divide-y divide-stone border-y border-stone">
        {lines.map((line) => (
          <li key={line.productId} className="flex flex-col gap-4 py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link href={`/products/${line.handle}`} onClick={onNavigate} className="font-serif text-2xl hover:text-moss t-quiet">
                  {line.title}
                </Link>
                <p className="label mt-1 text-moss">Concept, indicative price</p>
              </div>
              <p className="tabular-nums">{formatPrice(line.priceCents * line.quantity, line.currency)}</p>
            </div>
            <div className="flex items-center justify-between">
              <div role="group" aria-label={`Quantity for ${line.title}`} className="inline-flex items-center border border-stone">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${line.title}`}
                  onClick={() => cartActions.setQuantity(line.productId, line.quantity - 1)}
                  className="size-12 text-xl t-quiet hover:bg-stone/50"
                >
                  <span aria-hidden="true">−</span>
                </button>
                <span className="w-10 text-center tabular-nums" aria-live="polite">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${line.title}`}
                  onClick={() => cartActions.setQuantity(line.productId, line.quantity + 1)}
                  className="size-12 text-xl t-quiet hover:bg-stone/50"
                >
                  <span aria-hidden="true">+</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => cartActions.remove(line.productId)}
                className="label min-h-12 underline underline-offset-4 t-quiet hover:text-moss"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-6 space-y-2 text-[0.9375rem]">
        <div className="flex justify-between">
          <dt>Demo subtotal</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-ink/75">
          <dt>Tax and shipping</dt>
          <dd>Not calculated</dd>
        </div>
      </dl>

      <button type="button" disabled aria-describedby="checkout-note" className={`${btn.disabled} mt-6 w-full`}>
        Checkout unavailable
      </button>
      <p id="checkout-note" className="mt-3 text-sm text-ink/75">
        Demo mode. There is no checkout, no payment, and no order is created.
      </p>
      <button
        type="button"
        onClick={cartActions.clear}
        className="label mt-4 min-h-12 underline underline-offset-4 t-quiet hover:text-moss"
      >
        Clear demo cart
      </button>
    </div>
  );
}
