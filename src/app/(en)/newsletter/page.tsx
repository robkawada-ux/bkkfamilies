import type { Metadata } from "next";
import { og } from "@/lib/seo";
import PageHero from "@/components/ui/PageHero";
import NewsletterSignup from "@/components/ui/NewsletterSignup";

const description = "A free email every two weeks for families in Bangkok: family events, holiday camps, school news and new places to try.";

export const metadata: Metadata = {
  alternates: { canonical: "/newsletter" },
  title: "Newsletter",
  description,
  openGraph: og({ title: "BKK Families newsletter", description, path: "/newsletter" }),
};

const STATUS: Record<string, { tone: string; text: string }> = {
  confirmed: { tone: "bg-teal-50 text-purple-dark", text: "You're on the list. The next newsletter will land in your inbox. Thank you!" },
  expired: { tone: "bg-orange-50 text-purple-dark", text: "That confirmation link didn't work or has expired. Please sign up again below." },
  error: { tone: "bg-orange-50 text-purple-dark", text: "We couldn't finish your signup just now. Please try again, or email info@bkkfamilies.com." },
};

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const note = status ? STATUS[status] : undefined;
  return (
    <>
      <PageHero eyebrow="Free, every two weeks" title="The BKK Families Newsletter" subtitle="What's on for families in Bangkok, straight to your inbox." color="purple" />
      <div className="mx-auto max-w-3xl px-4 py-12">
        {note && <p className={`mb-6 rounded-xl px-5 py-4 text-sm font-semibold ${note.tone}`}>{note.text}</p>}
        <NewsletterSignup edition="en" />
        <ul className="mt-8 space-y-2 text-sm text-slate-700">
          <li>• Family events and things to do in the coming weeks</li>
          <li>• Holiday camps and activities before they fill up</li>
          <li>• School news, open days and term dates</li>
          <li>• Handy guides from the Bangkok Expat Families community</li>
        </ul>
        <p className="mt-6 text-xs text-slate-500">
          We only use your name and email to send this newsletter. Every email has an unsubscribe link. Prefer Thai?{" "}
          <a href="/th/newsletter" lang="th" hrefLang="th" className="font-semibold text-purple underline">
            รับฉบับภาษาไทย
          </a>
        </p>
      </div>
    </>
  );
}
