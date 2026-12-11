import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Approach",
  description: "How CROSSFIELD is thinking about considered golf and lifestyle essentials.",
};

const principles = [
  {
    title: "Organization",
    body: "We start with the small things golfers carry and ask where each one should live.",
  },
  {
    title: "Understated design",
    body: "Restrained shapes and a quiet palette, so the object supports the day instead of announcing itself.",
  },
  {
    title: "Everyday versatility",
    body: "The game comes first. We hope the same pieces prove useful for travel and daily life.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="Our approach" title="Considered essentials for the game and beyond.">
        <p>
          CROSSFIELD is a proposed golf and lifestyle accessories brand. It is early, and we would rather be clear about
          that than pretend otherwise.
        </p>
      </PageIntro>
      <section className={`${container} grid gap-12 py-16 md:grid-cols-[1fr_1.4fr] md:py-24`} aria-labelledby="principles">
        <h2 id="principles" className="h2">
          Design intentions
        </h2>
        <ul className="divide-y divide-stone border-y border-stone">
          {principles.map((p) => (
            <li key={p.title} className="py-8">
              <h3 className="h3">{p.title}</h3>
              <p className="mt-3 max-w-prose text-ink/85">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-stone/40" aria-labelledby="honest">
        <div className={`${container} py-16 md:py-24`}>
          <h2 id="honest" className="h2 max-w-2xl">
            Where things stand
          </h2>
          <p className="mt-6 max-w-prose text-lg">
            The name is provisional. The first product is a concept that still needs real samples, specifications and
            feedback from golfers. Until then, nothing here is for sale and every price is indicative.
          </p>
        </div>
      </section>
    </>
  );
}
