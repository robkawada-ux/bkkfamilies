import { buildSearchIndex } from "@/lib/searchIndex";

// Built once at deploy time, then served as a static file.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildSearchIndex(), {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" },
  });
}
