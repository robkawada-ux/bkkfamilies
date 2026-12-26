import type { Metadata } from "next";
import Link from "next/link";
import { og, SITE } from "@/lib/seo";
import FestiveFinder, { Meter } from "@/components/ui/FestiveFinder";
import { daysUntil, itemListJsonLd } from "@/lib/festive";
import {
  BY_AGE,
  CHECKED,
  CROWD_METER,
  FAQ,
  KIDS_DAY,
  KIDS_DAY_PATH,
  KIDS_DAY_SHARE_IMAGE,
  KIDS_DAY_YEAR,
  LAST_YEAR,
  MOTTO_EN,
  MOTTO_TH,
  NOT_YET,
  PLACES,
  PLACE_GROUPS,
  PLACE_TOGGLES,
  TIPS,
} from "@/lib/childrensday";

// Re-render every 6 hours so the countdown stays right.
export const revalidate = 21600;

const TITLE = "Children's Day 2027 in Bangkok with Kids: Where to Go";
const DESCRIPTION = `Children's Day ${KIDS_DAY_YEAR} in Bangkok is Saturday 9 January. ${PLACES.length} places to go with kids, from the Prime Minister's chair to Air Force flying displays, with times, rules and crowd levels.`;
const OG_IMAGE = `${SITE}${KIDS_DAY_SHARE_IMAGE}`;
const URL = `${SITE}${KIDS_DAY_PATH}`;
const PUBLISHED = "2026-12-26T09:00:00+07:00";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "children's day bangkok",
    "children's day 2027 bangkok",
    "children's day thailand 2027",
    "wan dek 2027",
    "children's day bangkok with kids",
    "children's day events bangkok",
    "thai children's day",
    "วันเด็ก 2570",
  ],
  alternates: { canonical: KIDS_DAY_PATH },
  openGraph: {
    ...og({ title: TITLE, description: DESCRIPTION, path: KIDS_DAY_PATH, type: "article", image: OG_IMAGE }),
    publishedTime: PUBLISHED,
  } as Metadata["openGraph"],
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: "Children's Day 2027 in Bangkok family guide: where to go with kids on Saturday 9 January" }],
  },
};

const BLUE = "#0b4f6c";
const SUN = "#f7b32b";
const CORAL = "#f25f5c";

const JUMP = [
  { href: "#where", label: "Where to go", icon: "🎈" },
  { href: "#coming", label: "Still to come", icon: "⏳" },
  { href: "#by-age", label: "By age", icon: "👨‍👩‍👧" },
  { href: "#tips", label: "Tips", icon: "🧭" },
  { href: "#faq", label: "FAQ", icon: "❓" },
];

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function SectionHead({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: string; id?: string }) {
  return (
    <div className="mb-6 max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-widest text-[#d9483f]">{eyebrow}</p>
      <h2 id={id} className="mt-2 font-heading text-2xl font-bold text-[#0b4f6c] md:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-3 leading-relaxed text-neutral-700">{intro}</p>}
    </div>
  );
}

/** A bunch of balloons drifting up the hero, decorative. */
function Balloons() {
  const balloons = [
    { x: 700, y: 60, r: 34, c: SUN },
    { x: 780, y: 30, r: 40, c: CORAL },
    { x: 860, y: 80, r: 32, c: "#7ad3e0" },
    { x: 930, y: 40, r: 28, c: SUN },
    { x: 620, y: 110, r: 26, c: "#ffffff" },
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMin slice" className="pointer-events-none absolute inset-0 h-full w-full">
      {balloons.map((b) => (
        <g key={b.x} opacity="0.5">
          <path d={`M${b.x} ${b.y + b.r * 1.2} q -12 60 6 120 t -4 140`} stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.5" fill="none" />
          <ellipse cx={b.x} cy={b.y} rx={b.r} ry={b.r * 1.2} fill={b.c} />
          <path d={`M${b.x - 5} ${b.y + b.r * 1.2} l5 8 l5 -8 Z`} fill={b.c} />
          <ellipse cx={b.x - b.r * 0.35} cy={b.y - b.r * 0.4} rx={b.r * 0.18} ry={b.r * 0.3} fill="#ffffff" opacity="0.45" />
        </g>
      ))}
    </svg>
  );
}

export default function ChildrensDayGuidePage() {
  const days = daysUntil(KIDS_DAY);
  const countdown =
    days > 1 ? `${days} sleeps to Children's Day` : days === 1 ? "Tomorrow!" : days === 0 ? "It's today!" : `See you in ${KIDS_DAY_YEAR + 1}`;
  const confirmedCount = PLACES.filter((p) => p.confirmed).length;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: [OG_IMAGE],
    datePublished: PUBLISHED,
    dateModified: `${CHECKED}T09:00:00+07:00`,
    author: { "@type": "Organization", name: "BKK Families", url: SITE },
    publisher: { "@type": "Organization", name: "BKK Families", url: SITE },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
    about: [{ "@type": "Thing", name: "Children's Day (Thailand)" }, { "@type": "Place", name: "Bangkok, Thailand" }],
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: "Children's Day in Bangkok with Kids", item: URL },
    ],
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  const eventList = itemListJsonLd(`Children's Day ${KIDS_DAY_YEAR} in Bangkok: family events`, PLACES, OG_IMAGE);

  return (
    <>
      {[articleJsonLd, breadcrumbJsonLd, faqJsonLd, ...(eventList ? [eventList] : [])].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      {/* HERO */}
      <header className="relative overflow-hidden px-4 pb-14 pt-10 text-white md:pb-20" style={{ background: `radial-gradient(ellipse at 85% 10%, #157a9e 0%, ${BLUE} 55%, #06303f 100%)` }}>
        <Balloons />
        <div className="relative mx-auto max-w-4xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/70">
            <Link href="/" className="hover:text-[#f7b32b]">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-[#f7b32b]">Blog</Link>
            <span className="mx-1.5">/</span>
            <span>Children&rsquo;s Day in Bangkok</span>
          </nav>
          <p className="inline-block rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#06303f]" style={{ background: SUN }}>
            Saturday 9 January {KIDS_DAY_YEAR}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-tight md:text-6xl">
            Children&rsquo;s Day in Bangkok <span className="block italic text-[#f7b32b]">with kids</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/90">
            Once a year Bangkok rolls out the red carpet for children. Government buildings open their doors, the Air Force flies for
            them, and malls and museums fill up with games and prizes. Here is where to go on Wan Dek, what is confirmed for{" "}
            {KIDS_DAY_YEAR}, and how to beat the queues.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-white/30 bg-white/10 px-4 py-2 font-heading text-lg font-bold text-[#f7b32b]">
              {countdown}
            </span>
            <a href="#where" className="rounded-full bg-white px-5 py-2.5 font-semibold text-[#0b4f6c] transition hover:bg-white/90">
              Where to go
            </a>
            <a href="#tips" className="rounded-full border-2 border-white/70 px-5 py-2 font-semibold text-white transition hover:bg-white/10">
              Tips for the day
            </a>
          </div>
          <p className="mt-6 text-sm text-white/70">by BKK Families · Updated {fmt(CHECKED)}</p>
        </div>
      </header>

      {/* JUMP TILES */}
      <nav aria-label="On this page" className="border-b border-black/5 bg-[#eef7fa] px-4 py-5">
        <ul className="mx-auto grid max-w-4xl grid-cols-5 gap-2">
          {JUMP.map((j) => (
            <li key={j.href}>
              <a
                href={j.href}
                className="flex h-full flex-col items-center gap-1 rounded-xl bg-white px-1 py-3 text-center text-xs font-bold text-[#0b4f6c] shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:ring-[#f7b32b]"
              >
                <span aria-hidden="true" className="text-2xl">{j.icon}</span>
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-4">
        {/* QUICK FACTS */}
        <section className="py-12" aria-labelledby="when">
          <SectionHead id="when" eyebrow="The quick version" title={`When is Children's Day ${KIDS_DAY_YEAR} in Thailand?`} />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">The day</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#0b4f6c]">Sat 9 January</p>
              <p className="mt-1 text-[15px] text-neutral-600">
                Always the second Saturday of January. It is not a public holiday, and most free programmes run from about 8am to 4pm.
              </p>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">This year&rsquo;s motto</p>
              <p className="mt-1 font-heading text-lg font-bold text-[#0b4f6c]">{MOTTO_TH}</p>
              <p className="mt-1 text-[15px] text-neutral-600">&ldquo;{MOTTO_EN}&rdquo; Given by the Prime Minister, as every year.</p>
            </div>
            <div className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">What is confirmed</p>
              <p className="mt-1 font-heading text-xl font-bold text-[#0b4f6c]">
                {confirmedCount} of {PLACES.length} so far
              </p>
              <p className="mt-1 text-[15px] text-neutral-600">
                Many venues announce in the first week of January. Unconfirmed cards show what ran in {LAST_YEAR}, labelled so, and turn
                green as they confirm.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* WHERE TO GO */}
      <section id="where" className="scroll-mt-20 bg-[#eef7fa] px-4 py-14" aria-labelledby="where-h">
        <div className="mx-auto max-w-6xl">
          <SectionHead
            id="where-h"
            eyebrow="Where to go"
            title="Where to go on Children's Day in Bangkok"
            intro={`${PLACES.length} places that run something for children. Filter by area, type and what you need. ${confirmedCount} have announced ${KIDS_DAY_YEAR}. The rest show what ran in ${LAST_YEAR}, to help you plan until they confirm. Crowd levels are our estimate, because no venue publishes numbers.`}
          />
          <div className="mb-6 flex flex-wrap gap-5 text-sm text-neutral-600">
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={1} theme="kids" caption={false} /> Calm: fine with toddlers</span>
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={2} theme="kids" caption={false} /> Busy: go early</span>
            <span className="flex items-center gap-2"><Meter meter={CROWD_METER} level={3} theme="kids" caption={false} /> Packed: expect queues</span>
          </div>
          <FestiveFinder
            items={PLACES}
            groups={PLACE_GROUPS}
            toggles={PLACE_TOGGLES}
            meter={CROWD_METER}
            theme="kids"
            label="Filter places to go on Children's Day"
            noun="places"
            empty="Nothing matches that. Try another area or drop a filter."
            lastYear={LAST_YEAR}
          />
          <p className="mt-6 rounded-lg bg-white px-4 py-3 text-sm text-neutral-600 ring-1 ring-black/5">
            Running a Children&rsquo;s Day event, or know one we have missed?{" "}
            <a href="mailto:info@bkkfamilies.com" className="font-semibold text-[#d9483f] hover:underline">Tell us</a> and we will add it.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* STILL TO COME */}
        <section id="coming" className="scroll-mt-20 py-14" aria-labelledby="coming-h">
          <SectionHead
            id="coming-h"
            eyebrow="Still to come"
            title={`Who has not announced ${KIDS_DAY_YEAR} yet`}
            intro={`These usually run something for Children's Day but had not published ${KIDS_DAY_YEAR} details when we last checked on ${fmt(CHECKED)}. We will add them as they announce.`}
          />
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-[15px] text-neutral-700">
            {NOT_YET.map((n) => (
              <li key={n}>{n}.</li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-[15px] text-neutral-700">
            Some international schools hold their own events that weekend too. Carroll Prep&rsquo;s Kid Rave on 9 January is in our{" "}
            <Link href="/camps" className="font-semibold text-[#d9483f] hover:underline">camps directory</Link>.
          </p>
        </section>
      </div>

      {/* BY AGE */}
      <section id="by-age" className="scroll-mt-20 px-4 py-14 text-white" style={{ background: BLUE }} aria-labelledby="by-age-h">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#f7b32b]">Plan by age</p>
            <h2 id="by-age-h" className="mt-2 font-heading text-2xl font-bold md:text-3xl">Children&rsquo;s Day in Bangkok, by age</h2>
            <p className="mt-3 leading-relaxed text-white/80">
              Picks from the list above, matched to what each age group enjoys. If a pick is last year&rsquo;s programme, check it has been
              confirmed before you set off.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {BY_AGE.map((a) => (
              <div key={a.who} className="rounded-xl bg-white/[0.08] p-5 ring-1 ring-white/10">
                <p className="text-xs font-bold uppercase tracking-widest text-[#f7b32b]">{a.who}</p>
                <h3 className="mt-1 font-heading text-lg font-bold">{a.title}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-white/85">
                  {a.picks.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4">
        {/* TIPS */}
        <section id="tips" className="scroll-mt-20 py-14" aria-labelledby="tips-h">
          <SectionHead id="tips-h" eyebrow="Before you go" title="Tips for Children's Day in Bangkok with kids" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TIPS.map((t) => (
              <div key={t.title} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-[#0b4f6c]">{t.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-neutral-700">{t.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 pb-14" aria-labelledby="faq-h">
          <SectionHead id="faq-h" eyebrow="Quick answers" title="Children's Day in Bangkok FAQ" />
          <div className="max-w-3xl space-y-3">
            {FAQ.map((f) => (
              <details key={f.question} className="group rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-heading text-lg font-bold text-[#0b4f6c]">{f.question}</summary>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="pb-16">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl px-6 py-8 text-[#06303f] md:flex-row md:items-center md:px-10" style={{ background: SUN }}>
            <div>
              <p className="font-heading text-2xl font-bold">Running a Children&rsquo;s Day event?</p>
              <p className="mt-1 text-[#06303f]/80">Send us the details and we&rsquo;ll add it. We update this guide as venues announce their {KIDS_DAY_YEAR} plans.</p>
            </div>
            <a href="mailto:info@bkkfamilies.com" className="shrink-0 rounded-full px-6 py-3 font-semibold text-white transition hover:opacity-90" style={{ background: BLUE }}>
              info@bkkfamilies.com
            </a>
          </div>
          <p className="mt-6 text-[15px] text-neutral-700">
            Out with the kids on the day? Share your photos in the{" "}
            <a href="https://www.facebook.com/groups/395501457186828" target="_blank" rel="noreferrer" className="font-semibold text-[#d9483f] hover:underline">
              Bangkok Expat Families
            </a>{" "}
            group. Looking for more to do? See our <Link href="/activities" className="font-semibold text-[#d9483f] hover:underline">activities directory</Link> and{" "}
            <Link href="/school-breaks" className="font-semibold text-[#d9483f] hover:underline">school breaks calendar</Link>.
          </p>
          <p className="mt-10 text-sm font-extrabold uppercase tracking-widest text-purple-dark">Your Bangkok Roadmap</p>
          <div className="mt-8 border-t border-black/10 pt-6">
            <Link href="/blog" className="text-sm font-semibold text-orange">← Back to Blog</Link>
          </div>
        </section>
      </div>
    </>
  );
}
