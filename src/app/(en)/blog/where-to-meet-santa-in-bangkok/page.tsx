import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { og } from "@/lib/seo";
import { ARTICLES } from "@/lib/articles";
import RichText, { stripRichText } from "@/components/ui/RichText";
import SantaSpotForm from "@/components/ui/SantaSpotForm";

// One page for everything Santa: the map first, then the guide, then the form
// for families to add a visit we missed. Content (body, headings, FAQ) lives
// in the article entry in lib/articles.ts so listings and the sitemap use it.
const SLUG = "where-to-meet-santa-in-bangkok";
const URL = `https://www.bkkfamilies.com/blog/${SLUG}`;

const SantaMap = dynamic(() => import("@/components/ui/SantaMap"), {
  loading: () => <div className="h-[460px] w-full animate-pulse rounded-2xl bg-neutral-200 sm:h-[560px]" />,
});

function getEntry() {
  const a = ARTICLES.find((x) => x.slug === SLUG);
  if (!a) notFound();
  return a;
}

export function generateMetadata(): Metadata {
  const a = getEntry();
  const description = a.metaDescription ?? a.excerpt;
  return {
    title: { absolute: a.title },
    description,
    keywords: a.keywords,
    alternates: { canonical: URL },
    openGraph: og({ title: a.title, description, path: `/blog/${SLUG}` }),
  };
}

export default function WhereToMeetSantaPage() {
  const a = getEntry();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.metaDescription ?? a.excerpt,
      datePublished: a.date,
      dateModified: a.updated ?? a.date,
      author: { "@type": "Organization", name: "BKK Families", url: "https://www.bkkfamilies.com" },
      publisher: { "@type": "Organization", name: "BKK Families" },
      mainEntityOfPage: { "@type": "WebPage", "@id": URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.bkkfamilies.com" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.bkkfamilies.com/blog" },
        { "@type": "ListItem", position: 3, name: a.title, item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (a.faq ?? []).map((f) => ({
        "@type": "Question",
        name: stripRichText(f.question),
        acceptedAnswer: { "@type": "Answer", text: stripRichText(f.answer) },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }} />
      ))}

      <div className="mx-auto max-w-6xl px-4 pt-10">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-neutral-400">
          <Link href="/" className="hover:text-orange">Home</Link>
          <span className="mx-1.5">/</span>
          <Link href="/blog" className="hover:text-orange">Blog</Link>
          <span className="mx-1.5">/</span>
          <span className="text-neutral-500">Where to meet Santa</span>
        </nav>
        <p className="text-xs font-bold uppercase tracking-wide text-teal">Christmas 2026</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-purple-dark md:text-4xl">{a.title}</h1>
        <p className="mt-3 max-w-3xl text-lg text-neutral-700">
          Every Santa visit we know about in Bangkok this December, from free mall photos to parties, workshops and
          Christmas dinners. Tap a pin for the date, price and how to book.
        </p>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <SantaMap />
        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
          <p className="text-neutral-800">
            <b>Spotted Santa somewhere?</b> Tell other Bangkok families where he is.
          </p>
          <a
            href="#add"
            className="rounded-full bg-[#c62f3a] px-5 py-2 font-bold text-white transition hover:bg-[#a82630]"
          >
            Add a Santa visit
          </a>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 pb-6 pt-4">
        <div className="prose prose-neutral max-w-none">
          {a.body.map((p, i) => {
            const heading = a.headings?.find((h) => h.beforeParagraph === i);
            return (
              <div key={i}>
                {heading && (
                  <h2 className="mb-3 mt-8 font-heading text-xl font-bold text-purple-dark md:text-2xl">
                    {heading.text}
                  </h2>
                )}
                <p className="mb-4 leading-relaxed text-neutral-700">
                  <RichText text={p} />
                </p>
              </div>
            );
          })}
        </div>
      </article>

      <section id="add" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-10">
        <h2 className="font-heading text-2xl font-bold text-purple-dark">Know a Santa visit we missed? Add it</h2>
        <p className="mb-5 mt-2 text-neutral-700">
          Tell other families where Santa is, whether it was free, and how long the queue was. We check each one
          before it goes on the map.
        </p>
        <SantaSpotForm />
      </section>

      {a.faq && a.faq.length > 0 && (
        <section className="mx-auto max-w-3xl px-4 pb-16">
          <h2 className="font-heading text-2xl font-bold text-purple-dark">Meeting Santa in Bangkok: questions</h2>
          <dl className="mt-4 space-y-4">
            {a.faq.map((f) => (
              <div key={f.question}>
                <dt className="font-bold text-neutral-900">{f.question}</dt>
                <dd className="mt-1 text-neutral-700">
                  <RichText text={f.answer} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </>
  );
}
