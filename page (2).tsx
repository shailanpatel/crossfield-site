import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Terms (draft)", description: "Draft placeholder for the terms of service." };

export default function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Draft" title="Terms of service" />
      <section className={`${container} max-w-3xl space-y-6 py-16 md:py-24`}>
        <p className="border border-stone p-4">
          This is a draft placeholder. It is not a legal document and has not been reviewed or approved.
        </p>
        <p>
          This site is a concept-stage prototype. Nothing on it is an offer for sale. Prices are indicative, products
          are not available, and no orders, reservations or pre-orders are accepted.
        </p>
        <p>
          Final terms covering sales, shipping, returns, liability and the identity of the selling entity must be written
          and approved before any checkout is enabled.
        </p>
      </section>
    </>
  );
}
