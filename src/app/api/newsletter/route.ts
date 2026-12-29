import { NextResponse } from "next/server";
import { SITE, checkSignup, looksLikeBot, makeToken, rateLimited, sendConfirmation, type Edition } from "@/lib/newsletter";

export const runtime = "nodejs";

// Newsletter signup: bot checks, then a confirmation email. See src/lib/newsletter.ts.
export async function POST(req: Request) {
  let f: Record<string, unknown>;
  try {
    f = await req.json();
  } catch {
    return NextResponse.json({ error: "Please try again." }, { status: 400 });
  }
  const edition: Edition = f.edition === "th" ? "th" : "en";
  const ok = NextResponse.json({ ok: true });

  // Bots get the same "check your email" answer, so they learn nothing, and no email is sent.
  if (looksLikeBot({ website: f.website, startedAt: f.startedAt, js: f.js })) return ok;

  const checked = checkSignup(f.name, f.email, edition);
  if ("error" in checked) return NextResponse.json({ error: checked.error }, { status: 400 });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: edition === "th" ? "ส่งคำขอบ่อยเกินไป กรุณาลองใหม่ภายหลัง" : "Too many signups from here. Please try again later." }, { status: 429 });
  }

  try {
    const token = makeToken({ ...checked, edition });
    const sent = await sendConfirmation({ ...checked, edition }, `${SITE}/api/newsletter/confirm?t=${token}`);
    if (!sent) throw new Error("send failed");
  } catch (e) {
    console.error("newsletter signup", e);
    return NextResponse.json(
      { error: edition === "th" ? "ระบบขัดข้อง กรุณาลองใหม่อีกครั้ง หรือส่งอีเมลมาที่ info@bkkfamilies.com" : "Something went wrong. Please try again, or email info@bkkfamilies.com." },
      { status: 500 },
    );
  }
  return ok;
}
