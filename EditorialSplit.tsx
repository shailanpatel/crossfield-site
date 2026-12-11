import { Placeholder } from "./Placeholder";
import { container } from "./ui";

export function EditorialSplit() {
  return (
    <section aria-labelledby="split-title" className="border-y border-stone">
      <div className={`${container} grid items-center gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-28`}>
        <Placeholder
          label="Detail"
          alt="Placeholder for a close-up detail photograph of textures and golf bag details. Not a final image."
          width={1200}
          height={1400}
          tone="forest"
          caption="Placeholder"
        />
        <div className="max-w-lg">
          <p className="label text-moss">The idea</p>
          <h2 id="split-title" className="h2 mt-4">
            Less clutter. More focus.
          </h2>
          <p className="mt-6 text-lg">
            The small things you carry to the course tend to end up everywhere. Tees in one pocket, a marker in
            another, keys and a phone wherever they land.
          </p>
          <p className="mt-4 text-lg">
            We are designing for a calmer start to the round, with a clear place for each essential. This is the
            intention behind the work, and it has not yet been tested with golfers.
          </p>
        </div>
      </div>
    </section>
  );
}
