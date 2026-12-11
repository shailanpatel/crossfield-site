"use client";

import Link from "next/link";
import { Dialog } from "./Dialog";
import { BrandMark } from "./BrandMark";
import { nav } from "./nav";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} label="Main menu" side="left">
      <div className="flex h-full flex-col">
        <div className="flex h-16 items-center justify-between border-b border-stone px-6">
          <BrandMark variant="horizontal" />
          <button type="button" onClick={onClose} className="label min-h-12 px-2">
            Close
          </button>
        </div>
        <nav aria-label="Main" className="flex flex-col px-6 py-8">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="border-b border-stone py-5 font-serif text-3xl t-quiet hover:text-moss"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto px-6 pb-8 text-sm text-ink/75">
          Concept-stage prototype. Nothing here is for sale.
        </p>
      </div>
    </Dialog>
  );
}
