"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const items = [
  ["Overview", "/dashboard"],
  ["Releases", "/dashboard/releases"],
  ["Services", "/dashboard/services"],
  ["Mosques", "/dashboard/mosques"],
  ["Content", "/dashboard/content"],
  ["Settings", "/dashboard/settings"],
];

export default function MobileDashboardNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-emerald/10 bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
      <div className="flex items-center gap-3"><Image src="/assets/logo.png" alt="" width={34} height={34} className="rounded-xl" /><b className="font-serif text-lg text-forest">Mishkat</b></div>
      <nav className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Dashboard sections">
        {items.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold ${pathname === href ? "bg-mint text-emerald" : "bg-canvas text-ink/55"}`}>{label}</Link>)}
      </nav>
    </header>
  );
}
