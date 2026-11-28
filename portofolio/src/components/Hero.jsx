import SafeImage from "./SafeImage";
import PaletteDots from "./PaletteDots";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function Hero({ profile }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      data-parallax-section
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-zinc-200 bg-zinc-50 py-14 transition-colors sm:scroll-mt-28 sm:py-20 lg:py-28 dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div
        aria-hidden="true"
        data-parallax="0.14"
        data-parallax-max="48"
        className="pointer-events-none absolute -right-36 -top-40 h-[28rem] w-[28rem] rounded-full border border-blue-500/10 dark:border-blue-300/10"
      />
      <div
        aria-hidden="true"
        data-parallax="0.1"
        data-parallax-max="36"
        className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl dark:bg-blue-400/10"
      />
      <div
        aria-hidden="true"
        data-parallax="0.04"
        data-parallax-max="18"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-30 [background-image:radial-gradient(var(--color-blue-500)_0.7px,transparent_0.7px)] [background-size:18px_18px] [mask-image:linear-gradient(to_right,black,transparent)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 lg:px-8">
        <div className="relative order-2 max-w-2xl text-center md:order-1 md:text-left">
          {/* <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-blue-800 shadow-sm dark:border-blue-900 dark:bg-zinc-900/80 dark:text-blue-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Terbuka untuk peluang kerja
          </p> */}

          <PaletteDots className="mb-3 flex justify-center md:justify-start" />

          <h1
            id="hero-name"
            className="text-4xl font-bold leading-[1.02] tracking-[-0.055em] text-zinc-900 sm:text-5xl lg:text-7xl dark:text-zinc-50"
          >
            {profile.name}
          </h1>

          <p className="mt-5 text-lg font-semibold leading-snug text-zinc-700 sm:text-xl dark:text-zinc-200">
            {profile.headline}
          </p>

          <div className="mt-3 flex items-center justify-center gap-2 text-sm text-zinc-600 md:justify-start dark:text-zinc-400">
            <MapPin className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-300" aria-hidden="true" />
            <span>{profile.domicile}</span>
          </div>

          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-600 text-pretty md:text-lg dark:text-zinc-400">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <a
              href="#project"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-800 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-400 dark:text-zinc-950 dark:hover:bg-blue-300"
            >
              Lihat proyek
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center gap-1.5 rounded-xl border border-zinc-300 bg-white/70 px-4 text-sm font-semibold text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-blue-400 dark:hover:text-blue-300"
            >
              Hubungi saya
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            {profile.github && <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-xl px-3 text-sm font-semibold text-zinc-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-400 dark:hover:text-blue-300"
              aria-label="Profil GitHub Muhammad Afriza (buka di tab baru)"
            >
              GitHub
            </a>}
          </div>
        </div>

        <div
          data-parallax="0.04"
          data-parallax-max="20"
          className="relative order-1 mx-auto w-full max-w-[13rem] md:order-2 md:max-w-[19rem]"
        >
          <div className="absolute -inset-4 rounded-[2.4rem] border border-dashed border-blue-500/30 dark:border-blue-300/20" aria-hidden="true" />
          <div className="absolute -right-5 top-8 z-10 rounded-xl border border-blue-200 bg-white/95 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-blue-800 shadow-lg dark:border-blue-800 dark:bg-zinc-900/95 dark:text-blue-200">
            Web · Mobile
          </div>
          <div className="relative rounded-[1.75rem] border border-zinc-200 bg-white p-2.5 shadow-2xl shadow-zinc-900/10 transition-transform duration-300 hover:-rotate-1 dark:border-zinc-700 dark:bg-zinc-900">
            <div className="overflow-hidden rounded-[1.25rem] bg-blue-100 dark:bg-blue-950">
              <SafeImage
                src={profile.avatar}
                alt={`Foto Profil ${profile.name}`}
                fallbackText="MA"
                priority={true}
                aspectRatio="aspect-square"
                className="h-full w-full"
                imageClassName="object-[center_30%]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
