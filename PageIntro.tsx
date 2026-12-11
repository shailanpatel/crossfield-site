import { container } from "./ui";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-stone">
      <div className={`${container} py-16 md:py-24`}>
        <p className="label text-moss">{eyebrow}</p>
        <h1 className="display mt-4 max-w-3xl">{title}</h1>
        {children ? <div className="mt-6 max-w-xl text-lg text-ink/85">{children}</div> : null}
      </div>
    </div>
  );
}
