import Link from "next/link";
import { btn } from "./ui";

interface Props {
  title: string;
  body: string;
  href?: string;
  cta?: string;
  onNavigate?: () => void;
}

export function EmptyState({ title, body, href = "/shop", cta = "Explore the collection", onNavigate }: Props) {
  return (
    <div className="flex flex-col items-start gap-5 border border-stone p-8">
      <h2 className="h3">{title}</h2>
      <p className="max-w-md text-ink/80">{body}</p>
      <Link href={href} onClick={onNavigate} className={btn.secondary}>
        {cta}
      </Link>
    </div>
  );
}
