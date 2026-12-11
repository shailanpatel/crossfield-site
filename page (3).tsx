import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, productFaq } from "@/components/Faq";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductGallery } from "@/components/ProductGallery";
import { catalog } from "@/lib/commerce";
import { container } from "@/components/ui";

type Params = Promise<{ handle: string }>;

export async function generateStaticParams() {
  const products = await catalog.listProducts();
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { handle } = await params;
  const product = await catalog.getProductByHandle(handle);
  if (!product) return {};
  return {
    title: `${product.title} (concept)`,
    description: "A concept in development. Not available for purchase.",
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { handle } = await params;
  const product = await catalog.getProductByHandle(handle);
  if (!product) notFound();

  // Intentionally no Product structured data, so nothing implies real availability.
  return (
    <div className={`${container} py-10 md:py-16`}>
      <nav aria-label="Breadcrumb" className="label mb-8 text-ink/75">
        <Link href="/shop" className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-moss">
          Shop
        </Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{product.title}</span>
      </nav>
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <ProductGallery images={product.images} />
        <ProductDetails product={product} />
      </div>
      <section aria-labelledby="pdp-faq" className="mt-20 max-w-3xl md:mt-28">
        <h2 id="pdp-faq" className="h2 mb-8">
          Questions
        </h2>
        <Faq items={productFaq} />
      </section>
    </div>
  );
}
