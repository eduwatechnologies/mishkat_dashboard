"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, LayoutDashboard, Megaphone, Settings, MapPin, BookOpen } from "lucide-react";
import Image from "next/image";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/releases", label: "App releases", icon: Megaphone },
  { href: "/dashboard/services", label: "API & services", icon: Activity },
  { href: "/dashboard/mosques", label: "Mosques", icon: MapPin },
  { href: "/dashboard/content", label: "Quran content", icon: BookOpen },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardNav() {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[250px] flex-col border-r border-emerald/10 bg-white px-4 py-6 lg:flex">
      <Link href="/" className="flex items-center gap-3 px-2">
        <Image src="/assets/logo.png" alt="" width={38} height={38} className="rounded-xl" />
        <div><div className="font-serif text-xl font-bold text-forest">Mishkat</div><div className="text-[9px] font-extrabold uppercase tracking-[.14em] text-ink/35">Maintenance</div></div>
      </Link>
      <p className="mb-2 mt-9 px-3 text-[9px] font-extrabold uppercase tracking-[.16em] text-ink/35">Workspace</p>
      <nav className="grid gap-1" aria-label="Dashboard sections">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold transition ${active ? "bg-mint text-emerald" : "text-ink/55 hover:bg-canvas hover:text-ink"}`}><Icon size={18} />{label}</Link>;
        })}
      </nav>
      <div className="mt-auto rounded-2xl border border-emerald/10 bg-canvas p-3">
        <p className="text-[9px] font-extrabold uppercase tracking-widest text-ink/35">Environment</p>
        <p className="mt-2 flex items-center gap-2 text-xs font-bold text-ink/70"><span className="h-2 w-2 rounded-full bg-emerald" /> Local preview</p>
      </div>
    </aside>
  );
}
