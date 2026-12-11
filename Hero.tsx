import Link from "next/link";
import { Placeholder } from "./Placeholder";
import { btn, container } from "./ui";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="on-dark bg-forest text-ivory">
      <div className={`${container} grid items-center gap-12 py-16 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-24`}>
        <div className="max-w-xl">
          <p className="label text-stone">CROSSFIELD / GOLF &amp; LIFESTYLE</p>
          <h1 id="hero-title" className="display mt-6">
            The game, considered.
          </h1>
          <p className="mt-6 max-w-md text-lg text-stone">
            Thoughtful essentials for the course and everything beyond it.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/shop" className={btn.onDark}>
              Explore the collection
            </Link>
            <Link href="/about" className={btn.onDarkOutline}>
              Our approach
            </Link>
          </div>
        </div>
        <Placeholder
          label="Hero image"
          caption="Placeholder"
          alt="Placeholder for hero photography, such as warm natural light across a muted course landscape. Not a final image."
          width={1200}
          height={1400}
          tone="moss"
          className="md:min-h-[560px]"
        />
      </div>
    </section>
  );
}
