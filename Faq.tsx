export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="divide-y divide-stone border-y border-stone">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 font-serif text-2xl t-quiet hover:text-moss">
            {item.q}
            <span aria-hidden="true" className="text-xl transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-prose pb-6 text-ink/85">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export const generalFaq: FaqItem[] = [
  {
    q: "Is CROSSFIELD a real brand I can buy from?",
    a: "Not yet. CROSSFIELD is a concept-stage project. The name is provisional, nothing is for sale, and no orders are being taken.",
  },
  {
    q: "When will the first product launch?",
    a: "There is no launch date. The product still needs supplier samples, specification checks and validation before any launch decision.",
  },
  {
    q: "What does the indicative price mean?",
    a: "It is a working figure used to design around. It is not an offer and it may change or never apply.",
  },
  {
    q: "Does the demo cart take payment?",
    a: "No. The cart exists to test the interface. There is no checkout, no payment and no order creation.",
  },
  {
    q: "Do you collect my data?",
    a: "Not in prototype mode. The launch interest form is a demonstration and does not read, store or send anything.",
  },
  {
    q: "Where will products ship, and how long will it take?",
    a: "Shipping and fulfillment have not been set up, so we do not make any shipping or delivery promises.",
  },
];

export const productFaq: FaqItem[] = [
  {
    q: "Can I buy The Course Organizer?",
    a: "No. It is a concept. Purchase is disabled and no pre-orders or reservations are taken.",
  },
  {
    q: "What size is it and what is it made from?",
    a: "Dimensions and materials have not been decided or verified, so we do not state them.",
  },
  {
    q: "Are the colors available?",
    a: "Forest and black are proposed colorways only. They are not inventory.",
  },
  {
    q: "Why does the page have a demo cart button?",
    a: "It lets us test quantity changes, removal and subtotals in the interface. It does not hold or reserve anything.",
  },
];
