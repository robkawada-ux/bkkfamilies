"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

interface Entry {
  t: string;
  u: string;
  k: string;
  s: string;
  x: string;
}

const PAGE = 30;

function score(e: Entry, q: string, tokens: string[]): number {
  const title = e.t.toLowerCase();
  let s = 0;
  if (title === q) s += 200;
  else if (title.startsWith(q)) s += 120;
  else if (title.includes(q)) s += 80;
  for (const t of tokens) {
    if (title.includes(t)) s += 10;
    if (e.k.toLowerCase().includes(t)) s += 5;
  }
  return s;
}

export default function SiteSearch() {
  const [index, setIndex] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("All");
  const [shown, setShown] = useState(PAGE);
  const inputRef = useRef<HTMLInputElement>(null);

  // Start from ?q= so the header link and shared links work.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("q");
      if (q) setQuery(q);
    } catch {
      /* ignore */
    }
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("/api/search-index")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad status"))))
      .then((data: Entry[]) => alive && setIndex(data))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  // Keep the address bar in step with the box, without adding history entries.
  useEffect(() => {
    try {
      const url = query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search";
      window.history.replaceState(null, "", url);
    } catch {
      /* ignore */
    }
    setShown(PAGE);
  }, [query, kind]);

  const q = query.trim().toLowerCase();
  const tokens = useMemo(() => q.split(/\s+/).filter(Boolean), [q]);

  const matches = useMemo(() => {
    if (!index || tokens.length === 0) return [];
    return index
      .filter((e) => tokens.every((t) => e.x.includes(t)))
      .map((e) => ({ e, s: score(e, q, tokens) }))
      .sort((a, b) => b.s - a.s || a.e.t.localeCompare(b.e.t))
      .map((m) => m.e);
  }, [index, q, tokens]);

  const kinds = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of matches) counts.set(m.k, (counts.get(m.k) ?? 0) + 1);
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [matches]);

  const filtered = kind === "All" ? matches : matches.filter((m) => m.k === kind);
  const visible = filtered.slice(0, shown);

  return (
    <div>
      <form
        role="search"
        onSubmit={(ev) => ev.preventDefault()}
        className="flex items-center gap-2 rounded-full border-2 border-purple-dark bg-white px-4 py-2"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-purple-dark" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <label htmlFor="site-search" className="sr-only">
          Search BKK Families
        </label>
        <input
          id="site-search"
          ref={inputRef}
          type="search"
          value={query}
          onChange={(ev) => {
            setQuery(ev.target.value);
            setKind("All");
          }}
          placeholder="Search schools, camps, hospitals, playgroups, articles..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-1 text-base text-purple-dark outline-none placeholder:text-purple-dark/50"
        />
      </form>

      {failed && (
        <p className="mt-6 rounded-xl bg-orange/20 p-4 text-sm text-purple-dark">
          Search could not load. Please refresh the page, or use the menu to browse.
        </p>
      )}

      {!failed && !index && <p className="mt-6 text-sm text-purple-dark/70">Loading...</p>}

      {index && tokens.length === 0 && (
        <p className="mt-6 text-sm text-purple-dark/70">
          Try a school name, a neighbourhood like Sukhumvit, a topic like &quot;summer camp&quot;, or a
          hospital.
        </p>
      )}

      {index && tokens.length > 0 && matches.length === 0 && (
        <div className="mt-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="font-semibold text-purple-dark">Nothing found for &quot;{query.trim()}&quot;.</p>
          <p className="mt-1 text-sm text-purple-dark/70">
            Check the spelling, try fewer words, or{" "}
            <Link href="/contact" className="font-semibold text-teal hover:underline">
              tell us what you were looking for
            </Link>
            .
          </p>
        </div>
      )}

      {matches.length > 0 && (
        <>
          <p className="mt-5 text-sm text-purple-dark/70" aria-live="polite">
            {filtered.length} result{filtered.length === 1 ? "" : "s"}
          </p>

          {kinds.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {[["All", matches.length] as [string, number], ...kinds].map(([k, n]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  aria-pressed={kind === k}
                  className={`rounded-full border-2 border-purple-dark px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                    kind === k ? "bg-purple-dark text-white" : "bg-white text-purple-dark hover:bg-purple-dark/10"
                  }`}
                >
                  {k} ({n})
                </button>
              ))}
            </div>
          )}

          <ul className="mt-4 space-y-3">
            {visible.map((e) => (
              <li key={e.u}>
                <Link
                  href={e.u}
                  className="block rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <span className="text-xs font-extrabold uppercase tracking-widest text-teal">{e.k}</span>
                  <span className="mt-0.5 block font-heading text-lg font-bold text-purple-dark">{e.t}</span>
                  {e.s && <span className="mt-1 block text-sm text-purple-dark/75">{e.s}</span>}
                </Link>
              </li>
            ))}
          </ul>

          {filtered.length > shown && (
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="mt-5 rounded-full border-2 border-purple-dark px-5 py-2 text-sm font-bold uppercase tracking-wide text-purple-dark hover:bg-purple-dark hover:text-white"
            >
              Show more
            </button>
          )}
        </>
      )}
    </div>
  );
}
