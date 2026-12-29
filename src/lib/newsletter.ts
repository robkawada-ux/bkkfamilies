// Family newsletter (Rob, 28 Dec 2026): every two weeks, an English edition for expat
// families and a Thai edition for Thai families (English Gang parents join the Thai one).
//
// Signup is double opt-in, so bots and typos never reach the list:
//   1. The form posts name + email to /api/newsletter. Bot checks run there.
//   2. Nothing is stored yet. The person gets a confirmation email whose link carries a
//      signed token (name, email, edition, expiry).
//   3. /api/newsletter/confirm checks the signature, then adds them to Resend as a
//      contact in the EN or TH segment. Broadcasts go to those segments.
// Unconfirmed signups never become Resend contacts, so they don't use up the free plan's
// 1,000 contacts.
//
// Vercel environment (project "bkkfamilies"):
//   RESEND_NEWSLETTER_KEY       Resend key with Full access (the Santa map's RESEND_API_KEY
//                               is sending-only and can't add contacts)
//   NEWSLETTER_SECRET           any long random string; signs confirmation links
//   RESEND_SEGMENT_EN           d8518e0e-bba9-44df-89e0-db6bd712fc3a ("BKK Families newsletter EN")
//   RESEND_SEGMENT_TH           c5521319-5fb2-4ca6-b8e6-91a76c78cf43 ("BKK Families newsletter TH")
//   NEWSLETTER_FROM             optional, default "BKK Families <news@bkkfamilies.com>"
//                               (bkkfamilies.com must be verified in Resend)
import { createHmac, timingSafeEqual } from "node:crypto";

export type Edition = "en" | "th";
export const SITE = "https://www.bkkfamilies.com";
const LINK_DAYS = 7;

export interface Pending {
  email: string;
  name: string;
  edition: Edition;
  exp: number; // ms since epoch
}

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const unb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");

function secret(): string {
  const s = process.env.NEWSLETTER_SECRET;
  if (!s || s.length < 16) throw new Error("NEWSLETTER_SECRET is not set");
  return s;
}

function sign(body: string, key = secret()): string {
  return createHmac("sha256", key).update(body).digest("base64url");
}

/** Signed confirmation token. Pure apart from the secret, for tests pass `key`. */
export function makeToken(p: Omit<Pending, "exp">, now = Date.now(), key?: string): string {
  const body = b64(JSON.stringify({ ...p, exp: now + LINK_DAYS * 86_400_000 }));
  return `${body}.${sign(body, key)}`;
}

/** The pending signup a token carries, or null if it's forged, malformed or expired. */
export function readToken(token: string, now = Date.now(), key?: string): Pending | null {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const want = Buffer.from(sign(body, key));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const p = JSON.parse(unb64(body)) as Pending;
    if (typeof p.email !== "string" || typeof p.name !== "string" || (p.edition !== "en" && p.edition !== "th")) return null;
    if (typeof p.exp !== "number" || p.exp < now) return null;
    return p;
  } catch {
    return null;
  }
}

const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

/** Cleans and checks a signup. Returns the error to show, or the cleaned values. */
export function checkSignup(rawName: unknown, rawEmail: unknown, edition: Edition): { name: string; email: string } | { error: string } {
  const name = (typeof rawName === "string" ? rawName : "").replace(/[\u0000-\u001f<>]+/g, " ").replace(/\s+/g, " ").trim();
  const email = (typeof rawEmail === "string" ? rawEmail : "").trim().toLowerCase();
  const th = edition === "th";
  if (name.length < 1 || name.length > 60) return { error: th ? "กรุณากรอกชื่อ" : "Please enter your name." };
  if (/https?:|www\.|\.(com|net|ru|xyz)\b/i.test(name)) return { error: th ? "กรุณากรอกชื่อจริง" : "Please enter just your name." };
  if (email.length > 120 || !EMAIL.test(email)) return { error: th ? "กรุณากรอกอีเมลให้ถูกต้อง" : "Please enter a valid email address." };
  return { name, email };
}

/** Bot checks that need no storage: a hidden field people never see, too-fast submits, and no JavaScript. */
export function looksLikeBot(fields: { website?: unknown; startedAt?: unknown; js?: unknown }, now = Date.now()): boolean {
  if (typeof fields.website === "string" && fields.website.trim() !== "") return true; // honeypot filled
  if (fields.js !== "1") return true; // the form only sends js=1 from the browser script
  const started = Number(fields.startedAt);
  if (!Number.isFinite(started)) return true;
  const age = now - started;
  return age < 3_000 || age > 86_400_000; // faster than a person can type, or a replayed old form
}

// Small per-instance limit on confirmation emails per IP, on top of the checks above.
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, now = Date.now(), max = 5, windowMs = 3_600_000): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return false;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function confirmEmail(p: Omit<Pending, "exp">, link: string): { subject: string; html: string; text: string } {
  const th = p.edition === "th";
  const subject = th ? "ยืนยันการรับจดหมายข่าว BKK Families" : "Confirm your BKK Families newsletter signup";
  const hi = th ? `สวัสดีครับ คุณ${esc(p.name)}` : `Hi ${esc(p.name)},`;
  const body = th
    ? "กดปุ่มด้านล่างเพื่อยืนยันการรับจดหมายข่าว BKK Families ทุกสองสัปดาห์ มีกิจกรรมสำหรับครอบครัว แคมป์ปิดเทอม และข่าวโรงเรียนในกรุงเทพฯ"
    : "Tap the button below to confirm you'd like the BKK Families newsletter every two weeks: family events, holiday camps and school news in Bangkok.";
  const button = th ? "ยืนยันการสมัคร" : "Confirm my signup";
  const ignore = th
    ? "ถ้าคุณไม่ได้สมัคร ไม่ต้องทำอะไร เราจะไม่ส่งอีเมลถึงคุณอีก ลิงก์นี้ใช้ได้ 7 วัน"
    : "If you didn't sign up, just ignore this email and you won't hear from us. The link works for 7 days.";
  const html = `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;color:#2d2140;line-height:1.6">
<p style="font-size:20px;font-weight:bold;color:#5b2a86;margin:0 0 16px">BKK Families</p>
<p>${hi}</p><p>${body}</p>
<p style="margin:24px 0"><a href="${esc(link)}" style="background:#f28c28;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px;display:inline-block">${button}</a></p>
<p style="font-size:13px;color:#6b6178">${ignore}</p></div>`;
  const text = `${th ? `สวัสดีครับ คุณ${p.name}` : `Hi ${p.name},`}\n\n${body}\n\n${button}: ${link}\n\n${ignore}`;
  return { subject, html, text };
}

async function resend(path: string, init: { method: string; body?: unknown }): Promise<Response> {
  // Its own full-access key (contacts need more than the Santa map's sending-only key).
  const key = process.env.RESEND_NEWSLETTER_KEY || process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_NEWSLETTER_KEY is not set");
  return fetch(`https://api.resend.com${path}`, {
    method: init.method,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
}

export async function sendConfirmation(p: Omit<Pending, "exp">, link: string): Promise<boolean> {
  const m = confirmEmail(p, link);
  const r = await resend("/emails", {
    method: "POST",
    body: { from: process.env.NEWSLETTER_FROM || "BKK Families <news@bkkfamilies.com>", to: [p.email], subject: m.subject, html: m.html, text: m.text },
  });
  if (!r.ok) console.error("newsletter: confirmation email failed", r.status, await r.text().catch(() => ""));
  return r.ok;
}

/** Adds (or re-subscribes) a confirmed person and puts them in their edition's segment. */
export async function addSubscriber(p: Pending): Promise<boolean> {
  const segment = p.edition === "th" ? process.env.RESEND_SEGMENT_TH : process.env.RESEND_SEGMENT_EN;
  if (!segment) throw new Error(`RESEND_SEGMENT_${p.edition.toUpperCase()} is not set`);
  const created = await resend("/contacts", { method: "POST", body: { email: p.email, first_name: p.name, unsubscribed: false } });
  if (!created.ok) {
    // Already a contact (for example someone who unsubscribed and came back): update instead.
    const updated = await resend(`/contacts/${encodeURIComponent(p.email)}`, { method: "PATCH", body: { first_name: p.name, unsubscribed: false } });
    if (!updated.ok) {
      console.error("newsletter: contact create/update failed", created.status, updated.status, await updated.text().catch(() => ""));
      return false;
    }
  }
  const seg = await resend(`/contacts/${encodeURIComponent(p.email)}/segments/${segment}`, { method: "POST" });
  if (!seg.ok && seg.status !== 409) {
    console.error("newsletter: add to segment failed", seg.status, await seg.text().catch(() => ""));
    return false;
  }
  return true;
}
