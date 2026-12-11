"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "./BrandMark";
import { MobileMenu } from "./MobileMenu";
import { nav } from "./nav";
import { cartActions, cartCount, useCartLines } from "@/lib/cart";
import { container } from "./ui";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cartCount(useCartLines());

  return (
    <header className="on-light sticky top-0 z-30 border-b border-stone bg-ivory">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-label="Open menu"
            className="-ml-3 flex size-12 items-center justify-center"
          >
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M0 1h22M0 7h22M0 13h22" />
            </svg>
          </button>
        </div>

        <Link href="/" aria-label="CROSSFIELD home" className="flex min-h-12 items-center max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2">
          <BrandMark variant="horizontal" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="label t-quiet flex min-h-12 items-center hover:text-moss">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={cartActions.openDrawer}
          aria-haspopup="dialog"
          aria-label={`Open demo cart, ${count} ${count === 1 ? "item" : "items"}`}
          className="-mr-3 flex min-h-12 items-center gap-2 px-3"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 8h14l-1 12H6L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className="label tabular-nums" aria-hidden="true">
            {count}
          </span>
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
