import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { container } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy (draft)", description: "Draft placeholder for the privacy policy." };

export default function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Draft" title="Privacy policy" />
      <section className={`${container} max-w-3xl space-y-6 py-16 md:py-24`}>
        <p className="border border-stone p-4">
          This is a draft placeholder. It is not a legal document and has not been reviewed or approved.
        </p>
        <p>
          In prototype mode this site does not collect personal information. The launch interest form is a demonstration
          and does not read, store or send what is typed into it. The demo cart keeps its contents in your browser tab
          only and sends nothing anywhere.
        </p>
        <p>
          A full policy covering data collection, analytics, cookies, retention, customer rights and handling of
          information from minors must be written and approved before launch.
        </p>
      </section>
    </>
  );
}
