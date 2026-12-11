import Link from "next/link";
import { BrandMark } from "./BrandMark";
import { nav } from "./nav";
import { container } from "./ui";

export function Footer() {
  return (
    <footer className="on-dark bg-forest text-ivory">
      <div className={`${container} grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:py-20`}>
        <div className="flex flex-col gap-6">
          <Link href="/" aria-label="CROSSFIELD home" className="inline-flex min-h-12 items-center self-start">
            <BrandMark variant="stacked" size={48} />
          </Link>
          <p className="max-w-xs text-sm text-stone">Considered essentials for the game and beyond.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="label mb-4 text-stone">Explore</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="inline-flex min-h-10 items-center t-quiet hover:text-stone">
                Home
              </Link>
            </li>
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-10 items-center t-quiet hover:text-stone">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" className="inline-flex min-h-10 items-center t-quiet hover:text-stone">
                Demo cart
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal">
          <h2 className="label mb-4 text-stone">Legal (drafts)</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/privacy" className="inline-flex min-h-10 items-center t-quiet hover:text-stone">
                Privacy, draft
              </Link>
            </li>
            <li>
              <Link href="/terms" className="inline-flex min-h-10 items-center t-quiet hover:text-stone">
                Terms, draft
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="label mb-4 text-stone">Contact</h2>
          <p className="text-sm text-stone">Contact details to be added before launch.</p>
        </div>
      </div>
      <div className="border-t border-ivory/20">
        <p className={`${container} py-6 text-xs tracking-wide text-stone`}>
          CROSSFIELD is a concept-stage prototype. The name is provisional and nothing on this site is for sale.
        </p>
      </div>
    </footer>
  );
}
