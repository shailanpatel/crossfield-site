import type { Metadata } from "next";
import { CartLines } from "@/components/CartLines";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Demo cart",
  description: "A demonstration cart for testing interactions. Nothing can be purchased.",
};

export default function CartPage() {
  return (
    <>
      <PageIntro eyebrow="Demo only" title="Demo cart">
        <p>This cart tests quantity changes, removal and subtotals. It cannot be used to buy anything.</p>
      </PageIntro>
      <section aria-label="Cart contents" className={`${container} max-w-3xl py-16 md:py-24`}>
        <CartLines />
      </section>
    </>
  );
}
