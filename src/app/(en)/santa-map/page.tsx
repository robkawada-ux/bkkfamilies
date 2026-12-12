import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { og } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import SantaSpotForm from "@/components/ui/SantaSpotForm";
import { SANTA_PINS, APPROVED_SIGHTINGS } from "@/lib/santaMap";

const SantaMap = dynamic(() => import("@/components/ui/SantaMap"), {
  loading: () => <div className="h-[460px] w-full animate-pulse rounded-2xl bg-neutral-200 sm:h-[560px]" />,
});

const TITLE = "Santa Spotted Map Bangkok 2026: Where to Meet Santa";
const DESCRIPTION =
  "A map of every Santa visit for Bangkok families in December 2026: malls, parties, workshops and Christmas dinners, plus Santa spottings sent in by other families.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.bkkfamilies.com/santa-map" },
  keywords: ["santa map bangkok", "where to meet santa in bangkok", "santa spotted bangkok", "santa bangkok 2026", "christmas map bangkok kids"],
  openGraph: og({ title: TITLE, description: DESCRIPTION, path: "/santa-map" }),
};

const FAQ = [
  {
    q: "Where can I meet Santa in Bangkok in December 2026?",
    a: "Confirmed for 2026: One Bangkok (24 to 27 December, with 1,500 baht in receipts), Siam Paragon (24 and 25 December, gifts for everyone), and family parties such as BAMBI on 12 December and Bambini Villa's Santa's Merry Town from 24 to 27 December. The map shows each one with its date and how to join.",
  },
  {
    q: "How do I add a Santa spotting to the map?",
    a: "Fill in the form on this page with where and when you saw Santa. A photo is optional. We check each spotting before it appears, usually within a day or two.",
  },
  {
    q: "Why are some pins marked approximate?",
    a: "Where we only know the street or area, the pin is placed close by rather than on the exact building. Check the address in the pin before you travel.",
  },
  {
    q: "Is it safe to share photos of children?",
    a: "Please only share photos of Santa, decorations or queue signs, and keep other people's children out of the shot. We do not publish photos with identifiable children who are not yours.",
  },
];

export default function SantaMapPage() {
  const confirmed = SANTA_PINS.filter((p) => p.status === "confirmed");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: TITLE,
        description: DESCRIPTION,
        url: "https://www.bkkfamilies.com/santa-map",
        isPartOf: { "@type": "WebSite", name: "BKK Families", url: "https://www.bkkfamilies.com" },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Christmas 2026"
        title="Santa spotted map, Bangkok"
        subtitle="Every Santa visit we know about, from free mall photos to private parties, plus Santa spottings from other Bangkok families."
        color="orange"
      />

      <section className="mx-auto max-w-6xl px-4 py-10">
        <SantaMap />
        <p className="mt-4 text-sm text-neutral-700">
          Want the full details and prices? Read our{" "}
          <Link href="/blog/where-to-meet-santa-in-bangkok" className="font-semibold text-[#c62f3a] underline">
            guide to where to meet Santa in Bangkok
          </Link>{" "}
          and the{" "}
          <Link href="/blog/christmas-in-bangkok-with-kids" className="font-semibold text-[#c62f3a] underline">
            Christmas in Bangkok with kids guide
          </Link>
          .
        </p>
      </section>

      <section className="bg-[#fdf8ef] px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold text-[#0f3b2e]">Confirmed for 2026</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {confirmed.map((p) => (
              <li key={p.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                <p className="font-bold text-[#0f3b2e]">{p.name}</p>
                <p className="text-sm font-semibold text-[#c62f3a]">{p.when}</p>
                <p className="text-sm text-neutral-600">{p.area}</p>
                <p className="mt-1 text-sm text-neutral-700">{p.details}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {APPROVED_SIGHTINGS.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-heading text-2xl font-bold text-[#0f3b2e]">Spotted by families</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {APPROVED_SIGHTINGS.map((s) => (
              <li key={s.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
                {s.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.photo} alt={s.photoAlt ?? "Santa spotted in Bangkok"} className="mb-3 w-full rounded-lg" loading="lazy" />
                )}
                <p className="font-bold text-[#0f3b2e]">{s.place}</p>
                <p className="text-sm text-neutral-600">
                  {s.date}
                  {s.by ? ` · ${s.by}` : ""}
                </p>
                <p className="mt-1 text-sm text-neutral-700">{s.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section id="add" className="mx-auto max-w-3xl px-4 py-12">
        <h2 className="font-heading text-2xl font-bold text-[#0f3b2e]">Spotted Santa? Put him on the map</h2>
        <p className="mb-5 mt-2 text-neutral-700">
          Tell other families where Santa is, whether it was free, and how long the queue was. We check each spotting
          before it goes live.
        </p>
        <SantaSpotForm />
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="font-heading text-2xl font-bold text-[#0f3b2e]">Santa map questions</h2>
        <dl className="mt-4 space-y-4">
          {FAQ.map((f) => (
            <div key={f.q}>
              <dt className="font-bold text-neutral-900">{f.q}</dt>
              <dd className="mt-1 text-neutral-700">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
