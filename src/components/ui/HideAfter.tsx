"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * Shows its children until the given moment, then removes them. The homepage is
 * cached for hours, so this makes a cut-off exact without waiting for a rebuild.
 * `at` is an ISO timestamp with an offset, e.g. "2026-12-25T15:00:00+07:00".
 */
export default function HideAfter({ at, children }: { at: string; children: ReactNode }) {
  const cutoff = Date.parse(at);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const ms = cutoff - Date.now();
    if (ms <= 0) {
      setGone(true);
      return;
    }
    // setTimeout caps at about 24.8 days; the box is only ever near its cutoff.
    if (ms > 2_000_000_000) return;
    const id = window.setTimeout(() => setGone(true), ms);
    return () => window.clearTimeout(id);
  }, [cutoff]);

  return gone ? null : <>{children}</>;
}
