import { mockCatalog } from "./mock-catalog";
import type { CatalogAdapter } from "./types";

/**
 * Single access point for catalog data. Swap this export for a Shopify
 * Storefront API adapter when approved. See README, "Shopify integration".
 */
export const catalog: CatalogAdapter = mockCatalog;

export { formatPrice } from "./format";
export type * from "./types";
