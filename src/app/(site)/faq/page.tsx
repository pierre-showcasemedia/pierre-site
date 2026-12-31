import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";
import { faqs, site } from "@/config/site";

// Frequently asked questions (Pierre, Dec 31 2026). The questions and answers
// are in src/config/site.ts (faqs), built from the site's own wording.
export const metadata: Metadata = {
  title: "FAQ",
  description: `Answers to common questions about booking, turnaround, travel and pricing with ${site.name}.`,
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const list = faqs();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="mx-auto max-w-[1600px] px-5 pb-24 pt-36 md:px-10 md:pb-32 md:pt-48">
        <div className="grid gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="label text-mute">FAQ</p>
            <h1 className="display mt-5 text-6xl md:text-7xl">Questions, answered</h1>
            <p className="mt-8 max-w-sm text-[17px] leading-relaxed text-ink-soft">
              Can&apos;t find what you need? Call or text {site.phoneDisplay}, or{" "}
              <Link href="/contact" className="underline underline-offset-2">send us a note</Link>.
            </p>
          </Reveal>
          <Reveal className="md:col-span-8" delay={120}>
            <div className="divide-y divide-line border-y border-line">
              {list.map((f) => (
                <details key={f.q} className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-light md:text-2xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden className="shrink-0 text-2xl text-accent transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
                  {f.href ? (
                    <Link href={f.href} className="label link-underline mt-5 inline-block pb-1">{f.link}</Link>
                  ) : null}
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
