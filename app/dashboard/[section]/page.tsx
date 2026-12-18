import Link from "next/link";

const names: Record<string, { title: string; eyebrow: string; description: string }> = {
  releases: { title: "App releases", eyebrow: "Build and publish", description: "Version identifiers, update manifest and build channels." },
  services: { title: "API & service health", eyebrow: "External dependencies", description: "Public API boundaries and configuration." },
  mosques: { title: "Mosques", eyebrow: "Community locations", description: "Mosque records are served by the existing Mishkat API." },
  content: { title: "Prayer & Quran content", eyebrow: "Content providers", description: "Content sources used by the mobile application." },
  settings: { title: "Settings", eyebrow: "Project configuration", description: "Environment-safe configuration and integration notes." },
};

export function generateStaticParams() {
  return Object.keys(names).map((section) => ({ section }));
}

export default async function DashboardSection({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const page = names[section];
  if (!page) return null;

  return (
    <div className="mx-auto max-w-[1380px] px-5 py-8 lg:px-8 lg:py-10">
      <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-emerald">{page.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-forest">{page.title}</h1>
      <p className="mt-2 text-sm text-ink/50">{page.description}</p>
      {section === "releases" && <ReleaseView />}
      {section === "services" && <ServicesView />}
      {section === "mosques" && <MosquesView />}
      {section === "content" && <ContentView />}
      {section === "settings" && <SettingsView />}
    </div>
  );
}

function ReleaseView() {
  const rows = [["App version", "1.0.0", "Expo config"], ["Android version code", "5", "Expo config"], ["Android package", "com.sodiqabdulazeez.mishkatquran", "Expo config"], ["iOS bundle", "com.sodiqabdulazeez.mishkatquran", "Expo config"], ["Update latest", "1.0.0", "web/version.json"], ["Update minimum", "1.0.0", "web/version.json"]];
  return <Panel title="App identifiers" subtitle="Static snapshot — no EAS connection"><Table rows={rows} /></Panel>;
}

function ServicesView() {
  const rows = [["AlQuran Cloud", "Qur'an text, audio and translations", "Public"], ["AlAdhan", "Prayer times and calculation methods", "Public"], ["Mishkat API", "Mosque search and submissions", "/mosques · /health", "Local server"]];
  return <Panel title="Service inventory" subtitle="Production credentials are never exposed here"><Table rows={rows} /></Panel>;
}

function MosquesView() {
  const rows = [["Community submissions", "POST /mosques", "Available"], ["Nearby search", "POST /mosques/nearby", "Available"], ["Prayer times", "PUT /mosques/:id/times", "Available"], ["Reports", "POST /mosques/report", "Available"]];
  return <><div className="mt-6 rounded-2xl border border-emerald/10 bg-white p-5"><p className="text-xs leading-6 text-ink/55">This prototype is connected to the existing Mishkat Express API contract. Live records are not fetched until a backend URL and database session are configured.</p></div><div className="mt-5"><Panel title="API routes" subtitle="Prepared for future administration"><Table rows={rows} /></Panel></div></>;
}

function ContentView() {
  const rows = [["AlQuran Cloud & Islamic Network CDN", "Surah and ayah text, translations, recitation audio"], ["AlAdhan", "Prayer times and calculation methods"], ["Pray & Events APIs", "Islamic calendar events"]];
  return <Panel title="Content sources" subtitle="Public third-party services used by the app"><Table rows={rows} /></Panel>;
}

function SettingsView() {
  const rows = [["Database", "PostgreSQL", "Environment variable"], ["API port", "4000", "Server default"], ["Mishkat API", "Not connected", "Static preview"], ["Analytics", "Disabled", "No tracking"]];
  return <><Panel title="Project settings" subtitle="Environment-safe overview"><Table rows={rows} /></Panel><div className="mt-5 rounded-2xl border border-emerald/10 bg-[#fffdf7] p-5 text-xs leading-6 text-ink/55">Do not store secrets in this dashboard or in Next.js public environment variables. Use server-side environment configuration and a private integration boundary.</div></>;
}

function Panel({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <section className="mt-6 overflow-hidden rounded-2xl border border-emerald/10 bg-white"><div className="border-b border-emerald/10 px-5 py-4"><h2 className="text-sm font-extrabold text-forest">{title}</h2><p className="mt-1 text-xs text-ink/45">{subtitle}</p></div>{children}</section>;
}

function Table({ rows }: { rows: string[][] }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-xs"><tbody>{rows.map((row, index) => <tr key={index} className="border-t border-emerald/10 first:border-t-0">{row.map((cell, cellIndex) => <td key={cellIndex} className={`px-5 py-4 ${cellIndex === 0 ? "font-bold text-forest" : "text-ink/55"}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
}
