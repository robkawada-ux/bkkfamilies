"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import {
  SANTA_PINS,
  UNMAPPED_EVENTS,
  APPROVED_SIGHTINGS,
  STATUS_LABEL,
  MAP_CENTER,
  MAP_ZOOM,
  type SantaPinStatus,
} from "@/lib/santaMap";

type Filter = "all" | "events" | "dinners";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "events", label: "Santa visits" },
  { id: "dinners", label: "Santa at dinner" },
];

const COLOUR: Record<SantaPinStatus, string> = {
  confirmed: "#c62f3a",
  check: "#e08a00",
  lastyear: "#0f3b2e",
};

// A smiling Santa face, drawn here so the pin looks cheerful on every device
// (the Santa emoji reads as stern on some phones).
const SANTA_FACE =
  '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">' +
  '<path d="M6.5 15.5C7 7 11 3.5 16 3.5S25 7 25.5 15.5Z" fill="#d7263d"/>' +
  '<rect x="5" y="13.5" width="22" height="4.5" rx="2.25" fill="#fff"/>' +
  '<circle cx="16" cy="3.8" r="2.6" fill="#fff"/>' +
  '<path d="M8.5 17.5h15v3c0 4.6-3.4 8-7.5 8s-7.5-3.4-7.5-8Z" fill="#f6cfae"/>' +
  '<path d="M7.5 18c0 7 3.6 12 8.5 12s8.5-5 8.5-12c-2.2 3.2-5 3.7-8.5 3.7S9.7 21.2 7.5 18Z" fill="#fff"/>' +
  '<path d="M10.5 22.5c1.2 1.8 3 2.8 5.5 2.8s4.3-1 5.5-2.8c-1.6.9-3.4 1.2-5.5 1.2s-3.9-.3-5.5-1.2Z" fill="#fff"/>' +
  '<path d="M11.2 19.6q1.3-1.6 2.6 0M18.2 19.6q1.3-1.6 2.6 0" stroke="#3b2a20" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
  '<circle cx="10.6" cy="21.4" r="1.5" fill="#f19a9a" opacity=".8"/><circle cx="21.4" cy="21.4" r="1.5" fill="#f19a9a" opacity=".8"/>' +
  '<path d="M12.6 22.8q3.4 3.6 6.8 0" stroke="#7a1f1f" stroke-width="1.4" fill="#fff" stroke-linecap="round" stroke-linejoin="round"/>' +
  "</svg>";

// Dinner pin: a plate with three small cookies for Santa.
const COOKIE_PLATE =
  '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">' +
  '<circle cx="16" cy="16" r="14" fill="#fff"/><circle cx="16" cy="16" r="10.5" fill="#eef1f4" stroke="#cfd6dd" stroke-width="1"/>' +
  [[11.2, 18.2], [20.8, 18.2], [16, 10.6]]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="4.1" fill="#c98a4b" stroke="#a56a30" stroke-width=".8"/>` +
        `<circle cx="${x - 1.3}" cy="${y - 1}" r=".8" fill="#4a2c17"/><circle cx="${x + 1.2}" cy="${y - 0.4}" r=".8" fill="#4a2c17"/><circle cx="${x - 0.2}" cy="${y + 1.5}" r=".8" fill="#4a2c17"/>`
    )
    .join("") +
  "</svg>";

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export default function SantaMap() {
  const el = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const layerRef = useRef<import("leaflet").LayerGroup | null>(null);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !el.current || mapRef.current) return;
      leafletRef.current = L;
      const map = L.map(el.current, { scrollWheelZoom: false }).setView(MAP_CENTER, MAP_ZOOM);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      mapRef.current = map;
      layerRef.current = L.layerGroup().addTo(map);
      setReady(true);
    })();
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const L = leafletRef.current;
    const layer = layerRef.current;
    if (!ready || !L || !layer) return;
    layer.clearLayers();

    // Santa pins are a light blue disc with a coloured ring, the ring shows the
    // status. Dinner pins keep a solid colour with a plate of cookies.
    const icon = (colour: string, emoji: string | null) =>
      L.divIcon({
        className: "",
        html: emoji
          ? `<div style="background:${colour};width:36px;height:36px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center">${emoji}</div>`
          : `<div style="background:#cfe6ff;width:36px;height:36px;border-radius:50%;border:4px solid ${colour};box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center">${SANTA_FACE}</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
        popupAnchor: [0, -16],
      });

    const showEvents = filter === "all" || filter === "events";
    const showDinners = filter === "all" || filter === "dinners";

    for (const p of SANTA_PINS) {
      const isDinner = p.status === "lastyear";
      if (isDinner ? !showDinners : !showEvents) continue;
      const html =
        `<strong>${esc(p.name)}</strong><br>${esc(p.area)}<br>` +
        `<span style="color:${COLOUR[p.status]};font-weight:600">${esc(STATUS_LABEL[p.status])}</span><br>` +
        `<b>${esc(p.when)}</b><br><span style="font-size:12px">${esc(p.details)}</span>` +
        (p.approx ? `<br><em style="font-size:11px">Pin is approximate, check the address.</em>` : "") +
        (p.link ? `<br><a href="${p.link}">${esc(p.linkLabel ?? "More")}</a>` : "");
      L.marker([p.lat, p.lng], { icon: icon(COLOUR[p.status], isDinner ? COOKIE_PLATE : null) })
        .bindPopup(html, { maxWidth: 280 })
        .addTo(layer);
    }

    {
      for (const s of APPROVED_SIGHTINGS) {
        if (!showEvents) break;
        const html =
          `<strong>Santa visit: ${esc(s.place)}</strong><br>${esc(s.date)}` +
          (s.by ? ` · ${esc(s.by)}` : "") +
          `<br><span style="font-size:12px">${esc(s.note)}</span>` +
          (s.photo ? `<br><img src="${esc(s.photo)}" alt="${esc(s.photoAlt ?? "Santa spotted in Bangkok")}" style="width:100%;margin-top:6px;border-radius:6px">` : "");
        L.marker([s.lat, s.lng], { icon: icon(COLOUR.confirmed, null) })
          .bindPopup(html, { maxWidth: 260 })
          .addTo(layer);
      }
    }
  }, [filter, ready]);

  return (
    <div>
      {SANTA_PINS.some((p) => p.status === "lastyear") && (
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Filter the map">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              filter === f.id ? "bg-[#c62f3a] text-white" : "bg-white text-neutral-700 ring-1 ring-black/10 hover:bg-neutral-50"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      )}
      <div
        ref={el}
        className="h-[460px] w-full overflow-hidden rounded-2xl ring-1 ring-black/10 sm:h-[560px]"
        role="application"
        aria-label="Map of Santa visits and spottings in Bangkok"
      />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-neutral-700">
        {(["confirmed", "check", "lastyear"] as const)
          .filter((k) => SANTA_PINS.some((p) => p.status === k))
          .map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: COLOUR[k] }} />
            {STATUS_LABEL[k]}
          </li>
        ))}
      </ul>

      {UNMAPPED_EVENTS.length > 0 && (
        <div className="mt-6 rounded-2xl bg-white p-5 ring-1 ring-black/10">
          <h2 className="font-heading text-lg font-bold text-neutral-900">Also happening, not on the map yet</h2>
          <p className="mt-1 text-sm text-neutral-600">
            We only pin a visit once we have a confirmed address. These are listed by the organisers, so check the details with them before you go.
          </p>
          <ul className="mt-4 space-y-4">
            {UNMAPPED_EVENTS.map((e) => (
              <li key={e.id} className="text-sm text-neutral-700">
                <p className="font-semibold text-neutral-900">{e.name}</p>
                <p><b>{e.when}</b></p>
                <p>{e.where}</p>
                <p className="mt-0.5">{e.details}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
