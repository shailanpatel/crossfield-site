import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { ProductCard } from "@/components/ProductCard";
import { catalog } from "@/lib/commerce";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Shop",
  description: "The first CROSSFIELD concept, currently in development.",
};

export default async function ShopPage() {
  const products = await catalog.listProducts();
  return (
    <>
      <PageIntro eyebrow="Collection" title="In development">
        <p>One concept so far. It is shown here to share the direction, and it cannot be purchased.</p>
      </PageIntro>
      <section aria-label="Products" className={`${container} py-16 md:py-24`}>
        <ul className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
