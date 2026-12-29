// Turns a newsletter issue (src/lib/newsletterIssues.ts) into the email HTML that Resend sends.
// Pure functions only, so the cron, the web view and tests all build exactly the same email.
//
// Resend fills two placeholders per subscriber when it sends a broadcast:
//   {{{contact.first_name|fallback}}}  the name they signed up with
//   {{{RESEND_UNSUBSCRIBE_URL}}}       their one-click unsubscribe link
// The web view swaps both for plain text (see forBrowser).
import { SITE, type Edition } from "./newsletter";
import type { EditionContent, Issue, IssueItem } from "./newsletterIssues";

const PURPLE = "#5C2D91";
const DARK = "#3D1E5C";
const ORANGE = "#F4831F";
const INK = "#2B2B2B";
const MUTED = "#6B6B7B";

export const FROM = "BKK Families <news@bkkfamilies.com>";

/** Name shown in Resend's broadcast list. The cron uses it to find a draft it already made. */
export function broadcastName(issue: Issue, edition: Edition): string {
  return `BKK Families newsletter #${issue.number} (${issue.sendOn}) ${edition.toUpperCase()}`;
}

export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** Site links get a source tag so Vercel Analytics can show what the newsletter brings in. */
export function tagLink(url: string, issue: Issue, edition: Edition): string {
  if (!url.startsWith(SITE) && !url.startsWith("/")) return url;
  const full = url.startsWith("/") ? `${SITE}${url}` : url;
  const [base, hash] = full.split("#");
  const sep = base.includes("?") ? "&" : "?";
  return `${base}${sep}utm_source=newsletter&utm_medium=email&utm_campaign=issue-${issue.number}-${edition}${hash ? `#${hash}` : ""}`;
}

const t = (edition: Edition, en: string, th: string) => (edition === "th" ? th : en);

function item(i: IssueItem, issue: Issue, edition: Edition): string {
  const when = i.when ? `<div style="font-size:12px;font-weight:bold;letter-spacing:0.5px;text-transform:uppercase;color:${ORANGE};margin:0 0 4px">${esc(i.when)}</div>` : "";
  const link = i.url
    ? `<div style="margin-top:6px"><a href="${esc(tagLink(i.url, issue, edition))}" style="color:${PURPLE};font-weight:bold;text-decoration:none">${esc(i.linkText ?? t(edition, "Read more", "อ่านต่อ"))} &rarr;</a></div>`
    : "";
  return `<tr><td style="padding:0 0 20px">
${when}<div style="font-size:17px;font-weight:bold;color:${INK};margin:0 0 4px">${esc(i.title)}</div>
<div style="font-size:15px;line-height:1.6;color:${INK}">${esc(i.text)}</div>${link}
</td></tr>`;
}

function body(c: EditionContent, issue: Issue, edition: Edition): string {
  const hello = t(edition, "Hi {{{contact.first_name|there}}},", "สวัสดีครับ คุณ{{{contact.first_name|ผู้อ่าน}}}");
  const para = (p: string) => `<p style="font-size:15px;line-height:1.6;color:${INK};margin:0 0 14px">${esc(p)}</p>`;
  const sections = c.sections
    .map(
      (s) => `<tr><td style="padding:10px 0 12px"><div style="font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:${PURPLE};border-bottom:2px solid ${ORANGE};padding-bottom:6px">${esc(s.heading)}</div></td></tr>
${s.items.map((i) => item(i, issue, edition)).join("\n")}`,
    )
    .join("\n");
  return `<p style="font-size:15px;line-height:1.6;color:${INK};margin:0 0 14px">${hello}</p>
${c.intro.map(para).join("\n")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:10px">${sections}</table>
${(c.outro ?? []).map(para).join("\n")}
<p style="font-size:15px;line-height:1.6;color:${INK};margin:0">${t(edition, "Rob", "Rob")}<br><span style="color:${MUTED}">BKK Families</span></p>`;
}

/** The full email. Table layout and inline styles, so it looks the same in Gmail, Outlook and phone apps. */
export function renderIssue(issue: Issue, edition: Edition): { subject: string; preview: string; html: string; text: string } {
  const c = issue[edition];
  if (!c) throw new Error(`Issue ${issue.number} has no ${edition} edition`);
  const signup = `${SITE}${edition === "th" ? "/th" : ""}/newsletter`;
  const footer = t(
    edition,
    `You're getting this because you signed up at bkkfamilies.com. Know a family who'd like it? Send them to <a href="${signup}" style="color:${MUTED}">bkkfamilies.com/newsletter</a>.<br>Want to reach Bangkok families? Email <a href="mailto:info@bkkfamilies.com" style="color:${MUTED}">info@bkkfamilies.com</a>.<br><a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:${MUTED}">Unsubscribe</a>`,
    `คุณได้รับอีเมลนี้เพราะสมัครรับจดหมายข่าวที่ bkkfamilies.com ถ้ามีเพื่อนที่น่าจะชอบ ส่งลิงก์ <a href="${signup}" style="color:${MUTED}">bkkfamilies.com/th/newsletter</a> ให้ได้เลยครับ<br><a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color:${MUTED}">ยกเลิกการรับจดหมายข่าว</a>`,
  );
  const html = `<!doctype html>
<html lang="${edition === "th" ? "th" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.subject)}</title></head>
<body style="margin:0;padding:0;background:#F3EEF8;font-family:Arial,Helvetica,${edition === "th" ? "'Noto Sans Thai','Leelawadee UI'," : ""}sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(c.preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F3EEF8"><tr><td align="center" style="padding:20px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:${PURPLE};padding:22px 28px">
<a href="${tagLink(SITE + (edition === "th" ? "/th" : ""), issue, edition)}" style="text-decoration:none"><span style="font-size:24px;font-weight:bold;color:#ffffff">BKK</span><span style="font-size:24px;font-weight:bold;color:${ORANGE}"> Families</span></a>
<div style="font-size:13px;color:#E4D8F0;margin-top:4px">${esc(t(edition, `Family newsletter · Issue ${issue.number}`, `จดหมายข่าวครอบครัว · ฉบับที่ ${issue.number}`))}</div>
</td></tr>
<tr><td style="padding:26px 28px 24px">${body(c, issue, edition)}</td></tr>
<tr><td style="background:${DARK};padding:18px 28px;font-size:12px;line-height:1.7;color:#CDBFDD">${footer.replace(new RegExp(`color:${MUTED}`, "g"), "color:#CDBFDD")}</td></tr>
</table></td></tr></table></body></html>`;
  return { subject: c.subject, preview: c.preview, html, text: plainText(c, issue, edition, signup) };
}

function plainText(c: EditionContent, issue: Issue, edition: Edition, signup: string): string {
  const lines: string[] = [t(edition, "Hi {{{contact.first_name|there}}},", "สวัสดีครับ คุณ{{{contact.first_name|ผู้อ่าน}}}"), "", ...c.intro.flatMap((p) => [p, ""])];
  for (const s of c.sections) {
    lines.push(s.heading.toUpperCase(), "");
    for (const i of s.items) {
      if (i.when) lines.push(i.when);
      lines.push(i.title, i.text);
      if (i.url) lines.push(tagLink(i.url, issue, edition));
      lines.push("");
    }
  }
  lines.push(...(c.outro ?? []).flatMap((p) => [p, ""]), "Rob", "BKK Families", "", signup, t(edition, "Unsubscribe: {{{RESEND_UNSUBSCRIBE_URL}}}", "ยกเลิกการรับ: {{{RESEND_UNSUBSCRIBE_URL}}}"));
  return lines.join("\n");
}

/** The email as a browser page: placeholders swapped for plain text, since Resend only fills them when sending. */
export function forBrowser(html: string, edition: Edition): string {
  return html
    .replace(/\{\{\{contact\.first_name\|([^}]*)\}\}\}/g, edition === "th" ? "ผู้อ่าน" : "there")
    .replace(/\{\{\{RESEND_UNSUBSCRIBE_URL\}\}\}/g, `${SITE}${edition === "th" ? "/th" : ""}/newsletter`);
}
