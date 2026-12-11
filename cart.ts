"use client";

import { useSyncExternalStore } from "react";
import type { CartLine, Product } from "./commerce/types";

/**
 * Demo-only cart. Lives in this browser tab's sessionStorage. Nothing is sent
 * anywhere, there is no checkout, and no tax or shipping is calculated.
 */
const KEY = "crossfield-demo-cart";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
let drawerOpen = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function load() {
  if (loaded) return;
  loaded = true;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartLine[];
      if (Array.isArray(parsed)) lines = parsed.filter((l) => l.quantity > 0);
    }
  } catch {
    /* storage unavailable, stay in memory */
  }
}

function commit(next: CartLine[]) {
  lines = next.length ? next : EMPTY;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* ignore */
  }
  emit();
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const cartActions = {
  add(product: Product, quantity = 1) {
    load();
    const existing = lines.find((l) => l.productId === product.id);
    if (existing) {
      commit(
        lines.map((l) =>
          l.productId === product.id ? { ...l, quantity: Math.min(l.quantity + quantity, 99) } : l,
        ),
      );
    } else {
      commit([
        ...lines,
        {
          productId: product.id,
          handle: product.handle,
          title: product.title,
          priceCents: product.priceCents,
          currency: product.currency,
          quantity,
        },
      ]);
    }
  },
  setQuantity(productId: string, quantity: number) {
    const q = Math.max(0, Math.min(99, Math.floor(quantity)));
    commit(
      q === 0
        ? lines.filter((l) => l.productId !== productId)
        : lines.map((l) => (l.productId === productId ? { ...l, quantity: q } : l)),
    );
  },
  remove(productId: string) {
    commit(lines.filter((l) => l.productId !== productId));
  },
  clear() {
    commit(EMPTY);
  },
  openDrawer() {
    drawerOpen = true;
    emit();
  },
  closeDrawer() {
    drawerOpen = false;
    emit();
  },
};

export function useCartLines(): CartLine[] {
  return useSyncExternalStore(
    subscribe,
    () => lines,
    () => EMPTY,
  );
}

export function useDrawerOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => drawerOpen,
    () => false,
  );
}

export function cartCount(l: CartLine[]): number {
  return l.reduce((n, x) => n + x.quantity, 0);
}

export function cartSubtotalCents(l: CartLine[]): number {
  return l.reduce((n, x) => n + x.priceCents * x.quantity, 0);
}
