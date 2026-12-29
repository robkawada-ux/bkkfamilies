// A newsletter issue as a web page: /api/newsletter/view?issue=1&edition=en (or th).
// For Rob to check an issue on the PR's Vercel preview before merging, and for anyone to read it in a browser.
import { getIssue } from "@/lib/newsletterIssues";
import { forBrowser, renderIssue } from "@/lib/newsletterEmail";

export function GET(request: Request) {
  const url = new URL(request.url);
  const issue = getIssue(Number(url.searchParams.get("issue")));
  const edition = url.searchParams.get("edition") === "th" ? "th" : "en";
  if (!issue || !issue[edition]) return new Response("Not found", { status: 404 });
  return new Response(forBrowser(renderIssue(issue, edition).html, edition), {
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
