import SafeImage from "./SafeImage";
import PaletteDots from "./PaletteDots";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function Hero({ profile }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="scroll-mt-24 sm:scroll-mt-28 border-b border-zinc-200 bg-zinc-50 py-12 sm:py-18 lg:py-24 dark:border-zinc-800 dark:bg-zinc-950 transition-colors"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16 lg:px-8">
        <div className="order-2 max-w-2xl text-center md:order-1 md:text-left">
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
            Terbuka untuk peluang kerja
          </p>

          <PaletteDots className="mb-3 flex justify-center md:justify-start" />

          <h1
            id="hero-name"
            className="text-4xl font-bold leading-[1.02] tracking-[-0.045em] text-zinc-900 sm:text-5xl lg:text-7xl dark:text-zinc-50"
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

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start">
            <a
              href="#project"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-blue-400 dark:text-zinc-950 dark:hover:bg-blue-300"
            >
              Lihat proyek
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-zinc-800 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-200 dark:hover:text-blue-300"
            >
              Hubungi saya
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center text-sm font-medium text-zinc-600 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-400 dark:hover:text-blue-300"
              aria-label="Profil GitHub Muhammad Afriza (buka di tab baru)"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="order-1 mx-auto w-full max-w-[13rem] md:order-2 md:max-w-[19rem]">
          <div className="rounded-[1.75rem] border border-zinc-200 bg-white p-2.5 shadow-lg shadow-zinc-900/5 dark:border-zinc-700 dark:bg-zinc-900">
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
