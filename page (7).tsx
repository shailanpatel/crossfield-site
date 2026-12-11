import type { Metadata } from "next";
import { Faq, generalFaq } from "@/components/Faq";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Straight answers about the CROSSFIELD concept and this prototype.",
};

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="FAQ" title="Straight answers." />
      <section aria-label="Frequently asked questions" className={`${container} max-w-4xl py-16 md:py-24`}>
        <Faq items={generalFaq} />
      </section>
    </>
  );
}
