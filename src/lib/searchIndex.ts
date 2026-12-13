import { SCHOOLS, AREA_LABEL } from "@/lib/schools";
import { CAMPS } from "@/lib/camps";
import { ACTIVITIES } from "@/lib/activities";
import { PLAYGROUPS } from "@/lib/playgroups";
import { FACILITIES } from "@/lib/healthcare";
import { PROVIDERS } from "@/lib/learningSupport";
import { INSURERS } from "@/lib/insurance";
import { ARTICLES } from "@/lib/articles";

/**
 * One searchable page. Short keys keep the JSON small:
 * t title, u url, k kind label, s snippet shown in results, x lowercase text matched against.
 */
export interface SearchEntry {
  t: string;
  u: string;
  k: string;
  s: string;
  x: string;
}

const clean = (s: string | undefined | null) =>
  (s ?? "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();

const clip = (s: string, n: number) =>
  s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "") + "...";

function entry(
  t: string,
  u: string,
  k: string,
  snippet: string,
  extra: Array<string | undefined | null>,
  bodyLimit = 900,
): SearchEntry {
  const s = clip(clean(snippet), 160);
  const body = clip(clean(snippet), bodyLimit);
  const x = [t, k, ...extra.map((e) => clean(e)), body].join(" ").toLowerCase();
  return { t, u, k, s, x };
}

export function buildSearchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];

  for (const s of SCHOOLS) {
    const areas = (s.areas ?? []).map((a) => (AREA_LABEL as Record<string, string>)[a] ?? a);
    out.push(
      entry(s.name, `/schools/${s.slug}`, "School", s.description ?? "", [
        ...areas,
        ...(s.curricula ?? []),
        s.ageRange,
      ]),
    );
  }

  for (const c of CAMPS) {
    out.push(entry(c.name, `/camps/${c.slug}`, "Camp", c.description, [c.area, c.mainVenue]));
  }

  for (const a of ACTIVITIES) {
    out.push(
      entry(a.name, `/activities/${a.slug}`, a.type === "Weekly class" ? "Class" : "Activity", a.description, [
        a.category,
        a.district,
        a.zone,
        a.venue,
        a.address,
      ]),
    );
  }

  for (const p of PLAYGROUPS) {
    out.push(
      entry(p.name, `/playgroups/${p.slug}`, "Playgroup", p.description, [p.kind, p.venue, p.district, p.zone]),
    );
  }

  for (const f of FACILITIES) {
    out.push(
      entry(f.name, `/healthcare/hospitals/${f.slug}`, "Healthcare", f.description, [
        f.thaiName,
        f.area,
        f.address,
      ]),
    );
  }

  for (const p of PROVIDERS) {
    out.push(
      entry(p.name, `/learning-support/${p.slug}`, "Learning support", p.description, [
        p.category,
        p.area,
        ...(p.tags ?? []),
      ]),
    );
  }

  for (const i of INSURERS) {
    out.push(entry(i.name, `/healthcare/insurance/${i.slug}`, "Insurance", "", []));
  }

  for (const a of ARTICLES) {
    out.push(
      entry(a.title, `/blog/${a.slug}`, "Article", a.excerpt, [a.category, ...a.body.slice(0, 3)], 1500),
    );
  }

  // Hub pages that are not in any data file.
  const hubs: Array<[string, string, string, string]> = [
    ["International schools in Bangkok", "/schools", "Directory", "Every international school we list, with curricula, areas and fees."],
    ["Camps and school breaks", "/camps", "Directory", "Holiday and summer camps, with dates and prices."],
    ["School break dates", "/school-breaks", "Directory", "International school term and holiday dates side by side."],
    ["Playgroups and storytimes", "/playgroups", "Directory", "Playgroups, classes and storytimes for babies and toddlers."],
    ["Activities for kids", "/activities", "Directory", "Days out and weekly classes for kids in Bangkok."],
    ["Healthcare", "/healthcare", "Directory", "Hospitals, paediatricians, maternity and insurance for families."],
    ["Emergency numbers", "/healthcare/emergency-numbers", "Healthcare", "Emergency numbers and hospitals for Bangkok families."],
    ["Learning support", "/learning-support", "Directory", "Therapy, tutoring and special needs support in Bangkok."],
    ["Contact and advertise", "/contact", "Page", "Get in touch, list your business or advertise with us."],
  ];
  for (const [t, u, k, s] of hubs) out.push(entry(t, u, k, s, []));

  // One entry per URL: the data files win over hubs if they ever collide.
  const seen = new Set<string>();
  return out.filter((e) => (seen.has(e.u) ? false : (seen.add(e.u), true)));
}
