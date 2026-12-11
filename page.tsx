import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { EditorialSplit } from "@/components/EditorialSplit";
import { InterestForm } from "@/components/InterestForm";
import { catalog } from "@/lib/commerce";
import { btn, container } from "@/components/ui";

const themes = [
  {
    title: "Organization",
    body: "A clear place for each small essential, so the routine before a round feels simpler.",
  },
  {
    title: "Understated design",
    body: "Quiet forms and a restrained palette. Nothing loud, nothing that needs explaining.",
  },
  {
    title: "Everyday versatility",
    body: "Made with the course in mind, and drawn to be useful well beyond it.",
  },
];

export default async function HomePage() {
  const [product] = await catalog.listProducts();

  return (
    <>
      <Hero />

      <section aria-labelledby="featured-title" className={`${container} py-20 md:py-28`}>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label text-moss">In development</p>
            <h2 id="featured-title" className="h2 mt-4">
              The first concept
            </h2>
          </div>
          <Link href="/shop" className={btn.secondary}>
            View the collection
          </Link>
        </div>
        <div className="mt-12 max-w-xl">
          <ProductCard product={product} />
        </div>
      </section>

      <EditorialSplit />

      <section aria-labelledby="philosophy-title" className={`${container} py-20 md:py-28`}>
        <h2 id="philosophy-title" className="h2 max-w-2xl">
          Purpose in every detail.
        </h2>
        <p className="mt-4 max-w-xl text-ink/80">These are our design intentions. They guide the work and are not product claims.</p>
        <ul className="mt-14 grid gap-px border border-stone bg-stone md:grid-cols-3">
          {themes.map((t, i) => (
            <li key={t.title} className="bg-ivory p-8 md:p-10">
              <p className="label text-moss">0{i + 1}</p>
              <h3 className="h3 mt-6">{t.title}</h3>
              <p className="mt-4 text-ink/85">{t.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="interest-title" className="on-dark bg-forest text-ivory">
        <div className={`${container} grid gap-12 py-20 md:grid-cols-2 md:py-28`}>
          <div>
            <p className="label text-stone">Launch interest</p>
            <h2 id="interest-title" className="h2 mt-4">
              Follow the development.
            </h2>
            <p className="mt-6 max-w-md text-stone">
              We may open a launch list once the product is validated. Today this is a preview of how it would look.
            </p>
          </div>
          <InterestForm />
        </div>
      </section>
    </>
  );
}
