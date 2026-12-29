// Daily (8am Bangkok, vercel.json): makes or refreshes Resend broadcast DRAFTS for newsletter issues due in
// the next 10 days, then emails Rob when a new draft is ready. It never sends a broadcast: Rob presses
// Send in Resend. See src/lib/newsletterIssues.ts for the whole flow.
//
// Safe to call by hand (it only ever makes or updates drafts). If CRON_SECRET is set in Vercel, calls
// must carry it, as Vercel's own cron calls do.
import { NextResponse } from "next/server";
import { bangkokDate, issuesDue } from "@/lib/newsletterIssues";
import { broadcastName, FROM, renderIssue } from "@/lib/newsletterEmail";
import { SITE, type Edition } from "@/lib/newsletter";

export const dynamic = "force-dynamic";

const API = "https://api.resend.com";

interface Broadcast {
  id: string;
  name: string | null;
  status: string;
}

function key(): string {
  const k = process.env.RESEND_NEWSLETTER_KEY || process.env.RESEND_API_KEY;
  if (!k) throw new Error("RESEND_NEWSLETTER_KEY is not set");
  return k;
}

async function resend(path: string, init: RequestInit = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json", ...(init.headers ?? {}) },
    cache: "no-store",
  });
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`Resend ${init.method ?? "GET"} ${path}: ${res.status} ${JSON.stringify(body)}`);
  return body;
}

async function listBroadcasts(): Promise<Broadcast[]> {
  const out: Broadcast[] = [];
  let after: string | undefined;
  for (let page = 0; page < 10; page++) {
    const body = (await resend(`/broadcasts?limit=100${after ? `&after=${after}` : ""}`)) as { data?: Broadcast[]; has_more?: boolean };
    const rows = body?.data ?? [];
    out.push(...rows);
    if (!body?.has_more || !rows.length) break;
    after = rows[rows.length - 1].id;
  }
  return out;
}

export async function GET(request: Request) {
  const cron = process.env.CRON_SECRET;
  if (cron && request.headers.get("authorization") !== `Bearer ${cron}`) return new NextResponse("Unauthorized", { status: 401 });

  const segments: Record<Edition, string | undefined> = { en: process.env.RESEND_SEGMENT_EN, th: process.env.RESEND_SEGMENT_TH };
  const today = bangkokDate();
  const due = issuesDue(today);
  if (!due.length) return NextResponse.json({ today, due: 0 });

  const existing = await listBroadcasts();
  const created: string[] = [];
  const updated: string[] = [];
  const left: string[] = [];

  for (const issue of due) {
    for (const edition of ["en", "th"] as Edition[]) {
      if (!issue[edition]) continue;
      const segment = segments[edition];
      if (!segment) throw new Error(`RESEND_SEGMENT_${edition.toUpperCase()} is not set`);
      const name = broadcastName(issue, edition);
      const mail = renderIssue(issue, edition);
      const fields = {
        name,
        segment_id: segment,
        from: process.env.NEWSLETTER_FROM || FROM,
        reply_to: "info@bkkfamilies.com",
        subject: mail.subject,
        preview_text: mail.preview,
        html: mail.html,
        text: mail.text,
      };
      const found = existing.find((b) => b.name === name);
      if (!found) {
        await resend("/broadcasts", { method: "POST", body: JSON.stringify(fields) }); // no `send`: stays a draft
        created.push(name);
      } else if (found.status === "draft") {
        await resend(`/broadcasts/${found.id}`, { method: "PATCH", body: JSON.stringify(fields) });
        updated.push(name);
      } else {
        left.push(`${name} (${found.status})`); // scheduled or sent: never touched
      }
    }
  }

  if (created.length) {
    const views = due
      .flatMap((i) => (["en", "th"] as Edition[]).filter((e) => i[e]).map((e) => `<li><a href="${SITE}/api/newsletter/view?issue=${i.number}&edition=${e}">Issue ${i.number} ${e.toUpperCase()}</a>, planned for ${i.sendOn}</li>`))
      .join("");
    await resend("/emails", {
      method: "POST",
      body: JSON.stringify({
        from: process.env.NEWSLETTER_FROM || FROM,
        to: process.env.NEWSLETTER_NOTIFY || "info@bkkfamilies.com",
        subject: `Newsletter drafts ready in Resend: ${created.length}`,
        html: `<p>Hi Rob,</p><p>New newsletter drafts are waiting in <a href="https://resend.com/broadcasts">Resend &gt; Broadcasts</a>:</p><ul>${created.map((n) => `<li>${n}</li>`).join("")}</ul><p>Read them in the browser:</p><ul>${views}</ul><p>Nothing has been sent. In Resend you can send a test to yourself, then press Send or schedule it.</p>`,
      }),
    });
  }

  return NextResponse.json({ today, due: due.map((i) => i.number), created, updated, left });
}
