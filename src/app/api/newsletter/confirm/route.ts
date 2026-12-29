import { NextResponse } from "next/server";
import { SITE, addSubscriber, readToken } from "@/lib/newsletter";

export const runtime = "nodejs";

// The link in the confirmation email. Adds the person to Resend, then shows the thank-you page.
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("t") ?? "";
  const p = readToken(token);
  if (!p) return NextResponse.redirect(`${SITE}/newsletter?status=expired`, 303);
  const page = p.edition === "th" ? "/th/newsletter" : "/newsletter";
  try {
    if (!(await addSubscriber(p))) throw new Error("add failed");
  } catch (e) {
    console.error("newsletter confirm", e);
    return NextResponse.redirect(`${SITE}${page}?status=error`, 303);
  }
  return NextResponse.redirect(`${SITE}${page}?status=confirmed`, 303);
}
