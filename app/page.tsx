import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  Bookmark,
  Compass,
  Download,
  Headphones,
  HeartHandshake,
  MoonStar,
  TimerReset,
} from "lucide-react";

const features = [
  { icon: BookOpen, title: "Mushaf reading", text: "Read the Uthmani text continuously like a printed mushaf or ayah by ayah." },
  { icon: Headphones, title: "Follow along, word by word", text: "Listen to recitation while each pronounced word is highlighted in step." },
  { icon: BellRing, title: "Prayer times & adhan", text: "Accurate times for your location, with calculation methods and gentle reminders." },
  { icon: Compass, title: "Find the Qibla", text: "Use your device to find the direction of the Ka'bah wherever you are." },
  { icon: Download, title: "Offline listening", text: "Download surahs for uninterrupted listening at home or while travelling." },
  { icon: Bookmark, title: "Bookmarks & reading plan", text: "Save ayahs, set a daily goal and keep a steady reading habit." },
];

const shots = [
  ["01-home.png", "Your day at a glance"],
  ["02-reader.png", "Read, ayah by ayah"],
  ["03-audio.png", "Listen with follow-along"],
  ["04-prayer-times.png", "Prayer times & adhan"],
  ["05-qibla.png", "Find the Qibla"],
  ["06-quran.png", "All 114 surahs"],
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#f8faf7] text-ink">
      <header className="sticky top-0 z-40 border-b border-emerald/10 bg-[#f8faf7]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3 font-serif text-xl font-bold text-forest" aria-label="Mishkat home">
            <Image src="/assets/logo.png" alt="" width={38} height={38} className="rounded-xl" />
            Mishkat
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-ink/65 md:flex" aria-label="Primary navigation">
            <Link href="#features" className="transition hover:text-emerald">Features</Link>
            <Link href="#screens" className="transition hover:text-emerald">Screenshots</Link>
            <Link href="#prayer" className="transition hover:text-emerald">Prayer</Link>
            <Link href="/privacy" className="transition hover:text-emerald">Privacy</Link>
          </nav>
          <a href="https://play.google.com/store/apps/details?id=com.sodiqabdulazeez.mishkatquran" target="_blank" rel="noopener" className="flex h-10 items-center gap-2 rounded-xl bg-emerald px-4 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-forest">
            <Download size={17} /> <span className="hidden sm:inline">Get the app</span>
          </a>
        </div>
      </header>

      <section className="relative border-b border-emerald/10">
        <div className="pointer-events-none absolute left-[8%] top-16 h-72 w-72 rounded-full bg-emerald/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_.92fr] lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald/15 bg-mint px-3.5 py-2 text-xs font-extrabold uppercase tracking-[.12em] text-emerald">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Free · No ads · Works offline
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-forest">
              Read, listen and <span className="text-emerald">live the Qur&apos;an.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/65">
              A calm, ad-free companion for the Uthmani mushaf, word-by-word recitation, prayer times, Qibla and gentle daily reminders.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="https://play.google.com/store/apps/details?id=com.sodiqabdulazeez.mishkatquran" target="_blank" rel="noopener" className="flex h-14 items-center gap-3 rounded-2xl bg-[#0d1f16] px-5 text-white shadow-soft transition hover:-translate-y-1">
                <Image src="/assets/playstore.png" alt="" width={26} height={26} className="h-[26px] w-[26px]" />
                <span><small className="block text-[9px] font-bold uppercase tracking-widest text-white/65">Get it on</small><b className="block text-sm">Google Play</b></span>
              </a>
              {/* <div aria-disabled="true" title="Coming soon" className="flex h-14 cursor-not-allowed items-center gap-3 rounded-2xl bg-[#0d1f16] px-5 text-white opacity-55">
                <Image src="/assets/appstore.png" alt="" width={26} height={26} className="h-[26px] w-[26px]" />
                <span><small className="block text-[9px] font-bold uppercase tracking-widest text-white/70">Coming soon</small><b className="block text-sm">App Store</b></span>
              </div> */}
              <Link href="#features" className="flex h-14 items-center gap-2 rounded-2xl border border-emerald/15 bg-white px-5 text-sm font-bold text-emerald transition hover:border-emerald/30 hover:bg-mint">
                Explore features <ArrowRight size={17} />
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <div className="absolute inset-8 rounded-full bg-emerald/10 blur-3xl" />
            <div className="relative rotate-[2deg] rounded-[42px] border-[9px] border-[#10291c] bg-[#10291c] p-1.5 shadow-[0_32px_70px_rgba(18,61,43,.24)]">
              <Image src="/assets/screen1.jpeg" alt="Mishkat home screen" width={900} height={1950} className="h-auto w-full rounded-[31px]" priority />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[.16em] text-emerald">Made for daily worship</p>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-forest md:text-5xl">Everything you need, nothing you don&apos;t.</h2>
          <p className="mt-5 text-base leading-7 text-ink/60">A focused set of tools for reading and living by the Qur&apos;an, thoughtfully designed with no clutter.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group rounded-3xl border border-emerald/10 bg-white p-6 shadow-[0_8px_28px_rgba(29,49,37,.04)] transition duration-300 hover:-translate-y-1 hover:border-emerald/20 hover:shadow-soft">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-emerald"><Icon size={22} /></div>
              <h3 className="mt-5 text-lg font-extrabold text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink/60">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="screens" className="border-y border-emerald/10 bg-[#edf5ef] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-emerald">A clearer daily rhythm</p><h2 className="mt-3 max-w-xl font-serif text-4xl font-semibold text-forest md:text-5xl">Calm on every screen.</h2></div>
            <p className="max-w-md text-sm leading-7 text-ink/60">Built around the moments you return to throughout the day.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shots.map(([file, caption]) => (
              <figure key={file} className="rounded-[28px] border border-emerald/10 bg-[#f8faf7] p-4">
                <div className="overflow-hidden rounded-[20px] border border-emerald/10 bg-white">
                  <Image src={`/assets/phone-screenshots/${file}`} alt={caption} width={800} height={1700} className="h-auto w-full" loading="lazy" />
                </div>
                <figcaption className="px-2 py-4 text-sm font-bold text-forest">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="prayer" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-8 rounded-[36px] bg-forest px-6 py-10 text-white md:grid-cols-[.8fr_1.2fr] md:p-12">
          <div>
            <MoonStar size={30} className="text-[#9bd1ae]" />
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight">Reminders that respect your attention.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[["Your own adhan", "Use the built-in adhan or a notification sound."], ["Home-screen widget", "See the next prayer without opening the app."], ["Reading reminders", "Gentle nudges help you stay consistent."]].map(([title, text]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/[.06] p-5">
                <TimerReset size={18} className="text-[#9bd1ae]" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[36px] border border-emerald/10 bg-white p-8 shadow-soft md:flex-row md:items-center md:p-12">
          <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-emerald">Available for Android</p><h2 className="mt-3 font-serif text-4xl font-semibold text-forest">Keep Mishkat close.</h2></div>
          <a href="https://play.google.com/store/apps/details?id=com.sodiqabdulazeez.mishkatquran" target="_blank" rel="noopener" className="flex h-14 items-center gap-3 rounded-2xl bg-emerald px-6 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-forest">
            <HeartHandshake size={20} /> Get Mishkat on Google Play
          </a>
        </div>
      </section>

      <footer className="border-t border-emerald/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm text-ink/55 md:flex-row md:items-center md:justify-between lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-serif text-lg font-bold text-forest"><Image src="/assets/logo.png" alt="" width={30} height={30} className="rounded-lg" /> Mishkat</Link>
          <nav className="flex gap-5"><Link href="/privacy" className="hover:text-emerald">Privacy</Link><Link href="#features" className="hover:text-emerald">Features</Link>
          {/* <Link href="/dashboard" className="hover:text-emerald">Dashboard</Link> */}
          </nav>
        </div>
      </footer>
    </main>
  );
}
