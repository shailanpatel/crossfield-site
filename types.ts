export type ProductStatus = "concept" | "in_development" | "active" | "archived";

export interface ProductImage {
  id: string;
  /** Meaningful alt text. Placeholders say so explicitly. */
  alt: string;
  /** Label shown on placeholder panels. */
  label: string;
  width: number;
  height: number;
  /** Local asset path. Absent while the image is a placeholder. */
  src?: string;
}

export interface ProposedVariant {
  id: string;
  title: string;
  /** Always false in prototype mode. Colorways are proposals, not inventory. */
  available: false;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  priceCents: number;
  currency: "USD";
  status: ProductStatus;
  images: ProductImage[];
  proposedVariants: ProposedVariant[];
  /** Intended features to validate. Not verified specifications. */
  intendedFeatures: string[];
}

export interface CartLine {
  productId: string;
  handle: string;
  title: string;
  priceCents: number;
  currency: "USD";
  quantity: number;
}

/** Catalog access sits behind this interface so Shopify can replace the mock later. */
export interface CatalogAdapter {
  listProducts(): Promise<Product[]>;
  getProductByHandle(handle: string): Promise<Product | null>;
}
