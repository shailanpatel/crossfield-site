import type { CatalogAdapter, Product } from "./types";

const courseOrganizer: Product = {
  id: "concept-course-organizer",
  handle: "course-organizer",
  title: "The Course Organizer",
  description:
    "A considered place for the small essentials you carry to the course. Designed around a simpler pre-round routine.",
  priceCents: 4999,
  currency: "USD",
  status: "concept",
  intendedFeatures: [
    "Compartments for tees and markers",
    "Valuables storage",
    "Compact form",
    "Convenient access",
  ],
  images: [
    {
      id: "front",
      alt: "Placeholder panel for a front view of The Course Organizer. Not a photograph of the product.",
      label: "Front view",
      width: 1200,
      height: 1500,
    },
    {
      id: "interior",
      alt: "Placeholder panel for an interior view showing intended compartments. Not a photograph of the product.",
      label: "Interior compartments",
      width: 1200,
      height: 1500,
    },
    {
      id: "detail",
      alt: "Placeholder panel for a close-up of surface detail. Not a photograph of the product.",
      label: "Detail close-up",
      width: 1200,
      height: 1500,
    },
    {
      id: "context",
      alt: "Placeholder panel for the product in context on a golf bag. Not a photograph of the product.",
      label: "On the bag",
      width: 1200,
      height: 1500,
    },
  ],
  proposedVariants: [
    { id: "forest", title: "Forest", available: false },
    { id: "black", title: "Black", available: false },
  ],
};

const products: Product[] = [courseOrganizer];

/** Local mock adapter. Replace with a Shopify Storefront API adapter after owner approval. */
export const mockCatalog: CatalogAdapter = {
  async listProducts() {
    return products;
  },
  async getProductByHandle(handle) {
    return products.find((p) => p.handle === handle) ?? null;
  },
};
