"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import {
  SANTA_PINS,
  APPROVED_SIGHTINGS,
  STATUS_LABEL,
  MAP_CENTER,
  MAP_ZOOM,
  type SantaPinStatus,
} from "@/lib/santaMap";

type Filter = "all" | "events" | "dinners" | "spotted";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "events", label: "Santa visits" },
  { id: "dinners", label: "Santa at dinner" },
  { id: "spotted", label: "Spotted by families" },
];

const COLOUR: Record<SantaPinStatus | "spotted", string> = {
  confirmed: "#c62f3a",
  check: "#e08a00",
  lastyear: "#0f3b2e",
  spotted: "#6a3fb5",
};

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

    const icon = (colour: string, emoji: string) =>
      L.divIcon({
        className: "",
        html: `<div style="background:${colour};width:34px;height:34px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font-size:18px">${emoji}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -16],
      });

    const showEvents = filter === "all" || filter === "events";
    const showDinners = filter === "all" || filter === "dinners";
    const showSpotted = filter === "all" || filter === "spotted";

    for (const p of SANTA_PINS) {
      const isDinner = p.status === "lastyear";
      if (isDinner ? !showDinners : !showEvents) continue;
      const html =
        `<strong>${esc(p.name)}</strong><br>${esc(p.area)}<br>` +
        `<span style="color:${COLOUR[p.status]};font-weight:600">${esc(STATUS_LABEL[p.status])}</span><br>` +
        `<b>${esc(p.when)}</b><br><span style="font-size:12px">${esc(p.details)}</span>` +
        (p.approx ? `<br><em style="font-size:11px">Pin is approximate, check the address.</em>` : "") +
        (p.link ? `<br><a href="${p.link}">${esc(p.linkLabel ?? "More")}</a>` : "");
      L.marker([p.lat, p.lng], { icon: icon(COLOUR[p.status], isDinner ? "🍽️" : "🎅") })
        .bindPopup(html, { maxWidth: 280 })
        .addTo(layer);
    }

    if (showSpotted) {
      for (const s of APPROVED_SIGHTINGS) {
        const html =
          `<strong>Santa spotted: ${esc(s.place)}</strong><br>${esc(s.date)}` +
          (s.by ? ` · ${esc(s.by)}` : "") +
          `<br><span style="font-size:12px">${esc(s.note)}</span>` +
          (s.photo ? `<br><img src="${esc(s.photo)}" alt="${esc(s.photoAlt ?? "Santa spotted in Bangkok")}" style="width:100%;margin-top:6px;border-radius:6px">` : "");
        L.marker([s.lat, s.lng], { icon: icon(COLOUR.spotted, "📸") })
          .bindPopup(html, { maxWidth: 260 })
          .addTo(layer);
      }
    }
  }, [filter, ready]);

  return (
    <div>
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
      <div
        ref={el}
        className="h-[460px] w-full overflow-hidden rounded-2xl ring-1 ring-black/10 sm:h-[560px]"
        role="application"
        aria-label="Map of Santa visits and spottings in Bangkok"
      />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-neutral-700">
        {(["confirmed", "check", "lastyear"] as const).map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: COLOUR[k] }} />
            {STATUS_LABEL[k]}
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full" style={{ background: COLOUR.spotted }} />
          Spotted by a family
        </li>
      </ul>
    </div>
  );
}
