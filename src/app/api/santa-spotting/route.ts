import { NextResponse } from "next/server";

// Receives a family's Santa spotting and emails it to the site owner with the
// photo attached. Nothing is published automatically: the owner approves each
// one by adding it to APPROVED_SIGHTINGS in src/lib/santaMap.ts.
//
// Needs RESEND_API_KEY in the Vercel environment. Optional:
//   SANTA_SPOT_TO    where spottings are sent (default info@bkkfamilies.com)
//   SANTA_SPOT_FROM  verified sender. Defaults to an englishgang.com address,
//                    the only domain verified in the Resend account. The email only
//                    goes to the site owner, never to the public.

export const runtime = "nodejs";

const MAX_PHOTO = 3_500_000;

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f]+/g, " ").trim().slice(0, max) : "";

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ error: "We could not read that form. Please try again." }, { status: 400 });
  }

  // Spam trap: real people never fill this hidden field.
  if (clean(fd.get("website"), 50)) return NextResponse.json({ ok: true });

  const place = clean(fd.get("place"), 120);
  const when = clean(fd.get("when"), 40);
  const note = clean(fd.get("note"), 500);
  const by = clean(fd.get("by"), 40);
  const email = clean(fd.get("email"), 120);
  const lat = Number(clean(fd.get("lat"), 20));
  const lng = Number(clean(fd.get("lng"), 20));
  const consent = fd.get("consent");

  if (!place || !when || !consent) {
    return NextResponse.json({ error: "Please add the place and time, and tick the box." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Spottings are not switched on yet. Please post yours in the Bangkok Expat Families Facebook group." },
      { status: 503 }
    );
  }

  const attachments: { filename: string; content: string }[] = [];
  const photo = fd.get("photo");
  let photoName = "";
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > MAX_PHOTO) {
      return NextResponse.json({ error: "That photo is too large. Please try a smaller one." }, { status: 413 });
    }
    photoName = `santa-${Date.now()}.jpg`;
    attachments.push({ filename: photoName, content: Buffer.from(await photo.arrayBuffer()).toString("base64") });
  }

  const hasPin = Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0 && lng !== 0;
  const date = when.slice(0, 10);
  const parsed = new Date(`${when}:00+07:00`);
  const whenText = Number.isNaN(parsed.getTime())
    ? when
    : parsed.toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Bangkok",
      });
  const block = `  {
    id: "${Date.now().toString(36)}",
    place: ${JSON.stringify(place)},
    lat: ${hasPin ? lat.toFixed(5) : "0 /* add coordinates */"},
    lng: ${hasPin ? lng.toFixed(5) : "0 /* add coordinates */"},
    date: ${JSON.stringify(date)},
    note: ${JSON.stringify(note)},${photoName ? `\n    photo: "/images/santa-spottings/${photoName}",\n    photoAlt: "Santa spotted at ${place.replace(/"/g, "'")}",` : ""}${by ? `\n    by: ${JSON.stringify(by)},` : ""}
  },`;

  const html = `<p><b>New Santa spotting</b></p>
<p><b>Place:</b> ${esc(place)}<br><b>When:</b> ${esc(whenText)} (Bangkok time)<br><b>By:</b> ${esc(by || "not given")}<br><b>Email:</b> ${esc(email || "not given")}<br><b>Pin:</b> ${hasPin ? `<a href="https://www.google.com/maps?q=${lat},${lng}">${lat.toFixed(5)}, ${lng.toFixed(5)}</a>` : "no location shared, look up the place"}</p>
<p><b>Note:</b> ${esc(note || "none")}</p>
<p>${photoName ? `Photo attached as ${esc(photoName)}. Save it to public/images/santa-spottings/ if you approve.` : "No photo."}</p>
<p>To approve, paste this into APPROVED_SIGHTINGS in src/lib/santaMap.ts:</p>
<pre style="background:#f4f4f4;padding:10px;white-space:pre-wrap">${esc(block)}</pre>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.SANTA_SPOT_FROM ?? "BKK Families Santa Map <santa-map@englishgang.com>",
      to: [process.env.SANTA_SPOT_TO ?? "info@bkkfamilies.com"],
      reply_to: email || undefined,
      subject: `Santa spotted: ${place}`,
      html,
      attachments,
    }),
  });

  if (!r.ok) {
    return NextResponse.json({ error: "We could not send that just now. Please try again in a minute." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
