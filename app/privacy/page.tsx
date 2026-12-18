import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f8faf7] px-5 py-12 text-ink">
      <article className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-bold text-emerald">← Back to Mishkat</Link>
        <h1 className="mt-6 font-serif text-5xl font-semibold text-forest">Privacy Policy</h1>
        <p className="mt-3 text-sm text-ink/55">Mishkat · Effective 29 November 2026</p>
        <div className="mt-10 space-y-8 leading-7 text-ink/75">
          <p>Mishkat has no user accounts, no advertising, and no analytics or tracking. It does not sell personal data.</p>
          <section><h2 className="font-serif text-2xl font-semibold text-forest">Information used on your device</h2><ul className="mt-3 list-disc pl-5"><li>Approximate or precise location for prayer times and Qibla.</li><li>Notifications for prayer and reading reminders you enable.</li><li>Local storage for Qur&apos;an text, downloads, bookmarks, settings and progress.</li></ul></section>
          <section><h2 className="font-serif text-2xl font-semibold text-forest">Third-party content requests</h2><p className="mt-3">The app requests Qur&apos;an text, audio, translations, prayer times and calendar content from public services. Requests include only the identifiers or coordinates needed to answer them.</p></section>
          <section><h2 className="font-serif text-2xl font-semibold text-forest">Data deletion</h2><p className="mt-3">There is no server-side account data managed by Mishkat. Uninstalling the app removes its local data and settings.</p></section>
        </div>
      </article>
    </main>
  );
}
