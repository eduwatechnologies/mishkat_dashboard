"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

const services = [
  ["AlQuran Cloud", "https://api.alquran.cloud/v1/meta"],
  ["AlAdhan", "https://api.aladhan.com/v1/methods"],
] as const;

export default function ServiceCheck() {
  const [checking, setChecking] = useState(false);
  const [results, setResults] = useState<Record<string, "Pending" | "Reachable" | "Unavailable">>({});

  async function runChecks() {
    if (checking) return;
    setChecking(true);
    const next: Record<string, "Reachable" | "Unavailable"> = {};
    await Promise.all(services.map(async ([name, url]) => {
      try {
        const response = await fetch(url, { mode: "cors", signal: AbortSignal.timeout(9000) });
        next[name] = response.ok ? "Reachable" : "Unavailable";
      } catch {
        next[name] = "Unavailable";
      }
    }));
    setResults(next);
    setChecking(false);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-emerald/10 bg-white">
      <div className="flex items-center justify-between border-b border-emerald/10 px-5 py-4"><div><h2 className="text-sm font-extrabold text-forest">Connected services</h2><p className="mt-1 text-xs text-ink/45">Browser-based public availability</p></div><button type="button" onClick={runChecks} disabled={checking} className="flex h-9 items-center gap-2 rounded-lg border border-emerald/10 bg-white px-3 text-xs font-bold text-emerald disabled:cursor-wait disabled:opacity-60"><RefreshCw size={14} className={checking ? "animate-spin" : ""} />{checking ? "Checking" : "Check now"}</button></div>
      <div className="divide-y divide-emerald/10">
        {services.map(([name, url]) => (
          <div key={name} className="flex items-center justify-between gap-4 px-5 py-4"><div><p className="text-sm font-bold text-forest">{name}</p><p className="mt-1 max-w-[260px] truncate text-[10px] text-ink/40">{url}</p></div><span className={`rounded-full px-3 py-1.5 text-[10px] font-extrabold ${results[name] === "Reachable" ? "bg-mint text-emerald" : results[name] === "Unavailable" ? "bg-red-50 text-red-700" : "bg-canvas text-ink/45"}`}>{checking ? "Checking" : results[name] ?? "Not checked"}</span></div>
        ))}
      </div>
    </section>
  );
}
