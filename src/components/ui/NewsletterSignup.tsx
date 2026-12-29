"use client";

import { useEffect, useState } from "react";

type Edition = "en" | "th";

const COPY = {
  en: {
    title: "Get the BKK Families newsletter",
    blurb: "Every two weeks: family events, holiday camps and school news in Bangkok. Free, and you can unsubscribe any time.",
    name: "Your name",
    email: "Email address",
    button: "Sign me up",
    sending: "Sending…",
    done: "Almost done! Check your inbox and tap the link to confirm. (Look in Promotions or Spam if you don't see it.)",
    error: "Something went wrong. Please try again.",
  },
  th: {
    title: "รับจดหมายข่าว BKK Families",
    blurb: "ทุกสองสัปดาห์ กิจกรรมสำหรับครอบครัว แคมป์ปิดเทอม และข่าวโรงเรียนในกรุงเทพฯ ฟรี และยกเลิกได้ทุกเมื่อ",
    name: "ชื่อของคุณ",
    email: "อีเมล",
    button: "สมัครรับข่าว",
    sending: "กำลังส่ง…",
    done: "อีกนิดเดียว! กรุณาเปิดอีเมลแล้วกดลิงก์เพื่อยืนยัน (ถ้าไม่เจอ ลองดูในโฟลเดอร์ Promotions หรือ Spam)",
    error: "ระบบขัดข้อง กรุณาลองใหม่อีกครั้ง",
  },
} as const;

/**
 * Newsletter signup (name + email). `variant="dark"` sits on the purple footer, `"card"` on page content.
 * Bot protection: a hidden "website" field, a minimum time on the page, and js=1 sent only by this script.
 * The server sends a confirmation email; nobody is added until they click it.
 */
export default function NewsletterSignup({ edition = "en", variant = "card", className = "" }: { edition?: Edition; variant?: "card" | "dark"; className?: string }) {
  const t = COPY[edition];
  const [startedAt, setStartedAt] = useState(0);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  useEffect(() => setStartedAt(Date.now()), []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setMsg("");
    const fd = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), website: fd.get("website"), edition, startedAt, js: "1" }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || t.error);
      setState("done");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : t.error);
    }
  }

  const dark = variant === "dark";
  const box = dark ? "rounded-xl bg-white/5 px-5 py-5" : "rounded-2xl border border-purple/15 bg-purple/5 p-6";
  const input = dark
    ? "w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-white/50 focus:border-teal focus:outline-none"
    : "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-purple focus:outline-none";

  return (
    <div className={`${box} ${className}`}>
      <h3 className={`font-heading text-lg font-bold ${dark ? "text-white" : "text-purple-dark"}`}>{t.title}</h3>
      <p className={`mt-1 text-sm ${dark ? "text-white/70" : "text-slate-600"}`}>{t.blurb}</p>
      {state === "done" ? (
        <p className={`mt-4 text-sm font-semibold ${dark ? "text-teal" : "text-purple-dark"}`} role="status">
          {t.done}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 grid gap-2 sm:grid-cols-[1fr_1.3fr_auto]">
          <label className="sr-only" htmlFor={`nl-name-${edition}-${variant}`}>{t.name}</label>
          <input id={`nl-name-${edition}-${variant}`} name="name" required maxLength={60} autoComplete="name" placeholder={t.name} className={input} />
          <label className="sr-only" htmlFor={`nl-email-${edition}-${variant}`}>{t.email}</label>
          <input id={`nl-email-${edition}-${variant}`} name="email" type="email" required maxLength={120} autoComplete="email" placeholder={t.email} className={input} />
          {/* Spam trap: hidden from people, bots fill it in. */}
          <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
            <label>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <button
            type="submit"
            disabled={state === "sending" || !startedAt}
            className="rounded-lg bg-orange px-4 py-2 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {state === "sending" ? t.sending : t.button}
          </button>
          {state === "error" && <p className={`text-sm sm:col-span-3 ${dark ? "text-orange" : "text-red-700"}`}>{msg}</p>}
        </form>
      )}
    </div>
  );
}
