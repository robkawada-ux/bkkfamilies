import type { Metadata } from "next";
import SiteSearch from "@/components/ui/SiteSearch";

export const metadata: Metadata = {
  title: "Search BKK Families",
  description: "Search every school, camp, activity, playgroup, hospital and article on BKK Families.",
  alternates: { canonical: "https://www.bkkfamilies.com/search" },
  // Search result pages should not compete with the real pages in Google.
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-3xl font-bold text-purple-dark sm:text-4xl">Search</h1>
      <p className="mt-2 mb-6 text-purple-dark/75">
        Find a school, camp, class, playgroup, hospital or article across the whole site.
      </p>
      <SiteSearch />
    </main>
  );
}
