"use client";

import Link from "next/link";
import { cartActions, useDrawerOpen } from "@/lib/cart";
import { CartLines } from "./CartLines";
import { Dialog } from "./Dialog";

export function CartDrawer() {
  const open = useDrawerOpen();
  return (
    <Dialog open={open} onClose={cartActions.closeDrawer} label="Demo cart">
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-stone px-6">
          <h2 className="label">Demo cart</h2>
          <button type="button" onClick={cartActions.closeDrawer} className="label min-h-12 px-2">
            Close
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="mb-6 border border-stone px-4 py-3 text-sm">
            Prototype only. This cart tests interactions and cannot be used to buy anything.
          </p>
          <CartLines onNavigate={cartActions.closeDrawer} />
          <Link
            href="/cart"
            onClick={cartActions.closeDrawer}
            className="label mt-6 inline-flex min-h-12 items-center underline underline-offset-4 t-quiet hover:text-moss"
          >
            View full cart page
          </Link>
        </div>
      </div>
    </Dialog>
  );
}
