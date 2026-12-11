import type { MetadataRoute } from "next";

// Prototype is noindex until launch approval.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
