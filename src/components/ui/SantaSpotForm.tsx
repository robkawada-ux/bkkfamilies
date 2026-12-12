"use client";

import { useState } from "react";

const MAX_EDGE = 1600;

// Months are spelled out so nobody has to guess day/month order.
const MONTHS = [
  { label: "Dec", num: "12", year: 2026 },
  { label: "Jan", num: "01", year: 2027 },
];
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const TIMES = Array.from({ length: 29 }, (_, i) => {
  const mins = 8 * 60 + i * 30; // 8:00 am to 10:00 pm
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return {
    value: `${String(h24).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    label: `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "am" : "pm"}`,
  };
});

async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * scale);
  const h = Math.round(bmp.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, w, h);
  return await new Promise((res, rej) =>
    canvas.toBlob((b) => (b ? res(b) : rej(new Error("resize failed"))), "image/jpeg", 0.82)
  );
}

export default function SantaSpotForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  function locate() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (p) => setCoords({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => setMsg("We could not get your location. Just type the place instead."),
      { timeout: 10000 }
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setMsg("");
    try {
      const form = e.currentTarget;
      const fd = new FormData(form);
      const month = MONTHS.find((x) => x.label === fd.get("m"));
      if (!month) throw new Error("Please choose the month.");
      const day = String(fd.get("d")).padStart(2, "0");
      fd.set("when", `${month.year}-${month.num}-${day}T${fd.get("t")}`);
      fd.delete("m");
      fd.delete("d");
      fd.delete("t");
      const photo = fd.get("photo");
      fd.delete("photo");
      if (photo instanceof File && photo.size > 0) {
        if (!photo.type.startsWith("image/")) throw new Error("Please choose a photo file.");
        const small = await shrink(photo);
        fd.append("photo", small, "santa.jpg");
      }
      if (coords) {
        fd.set("lat", String(coords.lat));
        fd.set("lng", String(coords.lng));
      }
      const r = await fetch("/api/santa-spotting", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Something went wrong. Please try again.");
      setState("done");
      form.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
        <p className="text-2xl">🎅</p>
        <h3 className="mt-2 text-lg font-bold text-[#0f3b2e]">Thank you, Santa spotter!</h3>
        <p className="mt-1 text-neutral-700">
          We check every spotting before it goes on the map, usually within a day or two.
        </p>
        <button type="button" onClick={() => setState("idle")} className="mt-4 text-sm font-semibold text-[#c62f3a] underline">
          Add another
        </button>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base focus:border-[#c62f3a] focus:outline-none focus:ring-2 focus:ring-[#c62f3a]/20";

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <label className="block text-sm font-semibold text-neutral-800">
        Where did you spot Santa? *
        <input name="place" required maxLength={120} className={field} placeholder="e.g. EmQuartier, ground floor" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset className="block text-sm font-semibold text-neutral-800">
          <legend>Date and time *</legend>
          <div className="mt-1 grid grid-cols-3 gap-2">
            <select name="m" required defaultValue="" aria-label="Month" className={`${field} mt-0`}>
              <option value="" disabled>
                Month
              </option>
              {MONTHS.map((x) => (
                <option key={x.label} value={x.label}>
                  {x.label}
                </option>
              ))}
            </select>
            <select name="d" required defaultValue="" aria-label="Day" className={`${field} mt-0`}>
              <option value="" disabled>
                Day
              </option>
              {DAYS.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
            <select name="t" required defaultValue="" aria-label="Time" className={`${field} mt-0`}>
              <option value="" disabled>
                Time
              </option>
              {TIMES.map((x) => (
                <option key={x.value} value={x.value}>
                  {x.label}
                </option>
              ))}
            </select>
          </div>
        </fieldset>
        <label className="block text-sm font-semibold text-neutral-800">
          Your first name (optional)
          <input name="by" maxLength={40} className={field} />
        </label>
      </div>
      <label className="block text-sm font-semibold text-neutral-800">
        Tell other families what to expect
        <textarea
          name="note"
          rows={3}
          maxLength={500}
          className={field}
          placeholder="Free or paid? Queue length? Good for toddlers?"
        />
      </label>
      <label className="block text-sm font-semibold text-neutral-800">
        Photo (optional)
        <input name="photo" type="file" accept="image/*" className="mt-1 block w-full text-sm" />
        <span className="mt-1 block text-xs font-normal text-neutral-600">
          Please choose a photo of Santa, the decorations or the queue sign. Keep other people&rsquo;s children out of
          the shot, and never include faces of children who are not yours.
        </span>
      </label>
      <div>
        <button type="button" onClick={locate} className="text-sm font-semibold text-[#c62f3a] underline">
          Use my current location for the pin
        </button>
        {coords && <span className="ml-2 text-sm text-green-700">Location added</span>}
      </div>
      <label className="block text-sm font-semibold text-neutral-800">
        Email, only if you want us to message you (optional)
        <input name="email" type="email" maxLength={120} className={field} />
      </label>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="flex items-start gap-2 text-sm text-neutral-700">
        <input name="consent" type="checkbox" required className="mt-1" />
        <span>
          I took this photo, and BKK Families may show my spotting, first name and photo on the Santa map. Nothing goes
          live until it has been checked.
        </span>
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-[#c62f3a] px-6 py-2.5 font-bold text-white transition hover:bg-[#a82630] disabled:opacity-60"
      >
        {state === "sending" ? "Sending..." : "Send my Santa spotting"}
      </button>
      {msg && (
        <p role="alert" className="text-sm font-semibold text-[#c62f3a]">
          {msg}
        </p>
      )}
    </form>
  );
}
