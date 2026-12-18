import { Activity, BellRing, Box, CircleGauge, ExternalLink } from "lucide-react";
import Link from "next/link";
import ServiceCheck from "@/components/ServiceCheck";

export default function DashboardOverview() {
  const metrics = [
    ["App version", "1.0.0", "Expo app", Box],
    ["Platforms", "2", "Android and iOS", CircleGauge],
    ["Build channels", "3", "Development, preview, production", Activity],
    ["External APIs", "2", "Checks not yet run", BellRing],
  ] as const;
  return (
    <div className="mx-auto max-w-[1380px] px-5 py-8 lg:px-8 lg:py-10">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-emerald">Maintenance workspace</p><h1 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">App overview</h1><p className="mt-2 text-sm text-ink/50">A configuration snapshot for Mishkat.</p></div><span className="w-fit rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-[10px] font-extrabold text-amber-700">Read-only preview</span></div>
      <div className="mt-6 rounded-2xl border border-amber-100 bg-[#fffdf7] px-4 py-3 text-xs leading-6 text-ink/60"><b className="text-ink/75">Static project dashboard.</b> Build history and user analytics are not connected. Service status updates only when you run a browser check.</div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, note, Icon]) => <article key={label} className="rounded-2xl border border-emerald/10 bg-white p-5 shadow-[0_8px_24px_rgba(29,49,37,.035)]"><div className="flex items-center justify-between text-xs font-bold text-ink/45"><span>{label}</span><span className="grid h-8 w-8 place-items-center rounded-lg bg-mint text-emerald"><Icon size={16} /></span></div><p className="mt-4 text-2xl font-extrabold tracking-tight text-forest">{value}</p><p className="mt-1 text-[10px] text-ink/40">{note}</p></article>)}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <div className="grid gap-5"><ServiceCheck /><section className="rounded-2xl border border-emerald/10 bg-white p-5"><h2 className="text-sm font-extrabold text-forest">Maintenance checklist</h2><div className="mt-4 grid gap-3">{["Review Android exact-alarm permission before publishing","Replace the [NAME] dedication placeholder","Confirm iOS widget scope before a future release"].map((item) => <div key={item} className="flex items-start gap-3 border-t border-emerald/10 pt-3 text-xs"><span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-amber-400" /><span><b className="text-forest">{item}</b><p className="mt-1 text-ink/45">Documented project reminder — not an automated check.</p></span></div>)}</div></section></div>
        <aside className="grid content-start gap-5"><section className="rounded-2xl border border-emerald/10 bg-white p-5"><h2 className="text-sm font-extrabold text-forest">Release snapshot</h2><p className="mt-1 text-xs text-ink/45">Current project configuration</p><p className="mt-5 text-3xl font-extrabold text-forest">v1.0.0</p><div className="mt-4 divide-y divide-emerald/10 text-xs"><div className="flex justify-between py-3"><span className="text-ink/45">Android build</span><b>5</b></div><div className="flex justify-between py-3"><span className="text-ink/45">Package</span><b className="max-w-[150px] text-right">com.sodiqabdulazeez.mishkatquran</b></div></div><Link href="/dashboard/releases" className="mt-3 flex h-10 items-center justify-between rounded-lg border border-emerald/10 px-3 text-xs font-bold text-emerald">View releases <ExternalLink size={14} /></Link></section></aside>
      </div>
    </div>
  );
}
