"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { href: "#home", label: "Beranda" },
  { href: "#pendidikan", label: "Pendidikan" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#project", label: "Proyek" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#sertifikasi", label: "Sertifikasi" },
  { href: "#kontak", label: "Kontak" },
];

const LINKEDIN_URL = "https://www.linkedin.com/in/your-profile";

export default function Footer({ profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      data-parallax-section
      className="relative isolate overflow-hidden border-t border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
    >
      <div
        aria-hidden="true"
        data-parallax="0.08"
        data-parallax-max="24"
        className="pointer-events-none absolute -right-24 -bottom-28 h-72 w-72 rounded-full border border-blue-700/10 dark:border-blue-300/10"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid gap-8 border-b border-zinc-200 pb-8 dark:border-zinc-800 md:grid-cols-[1.2fr_0.8fr] md:gap-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-blue-700 dark:text-blue-300">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-blue-700 dark:bg-blue-300"
              />
              Terbuka untuk kolaborasi
            </div>

            <a
              href="#home"
              className="inline-block text-3xl font-bold tracking-tight text-zinc-900 transition-colors hover:text-blue-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-zinc-50 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300 sm:text-4xl"
            >
              {profile.name}
            </a>
            <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              Pengembang Aplikasi Web &amp; Mobile
            </p>

            <nav aria-label="Media sosial" className="mt-5 flex flex-wrap gap-3">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Kunjungi profil GitHub (buka di tab baru)"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-500 px-4 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-zinc-500 dark:text-zinc-300 dark:hover:border-blue-300 dark:hover:bg-zinc-900 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi profil LinkedIn (buka di tab baru)"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-500 px-4 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-zinc-500 dark:text-zinc-300 dark:hover:border-blue-300 dark:hover:bg-zinc-900 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              Jelajahi
            </p>
            <nav
              aria-label="Navigasi footer"
              className="grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-3 md:grid-cols-2"
            >
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="group inline-flex min-h-11 items-center text-sm text-zinc-700 transition-colors hover:text-blue-700 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-300 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
                >
                  <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-blue-700 dark:group-hover:border-blue-300">
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            © {new Date().getFullYear()} {profile.name}. Seluruh hak cipta
            dilindungi.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-zinc-500 px-4 text-sm font-semibold text-zinc-700 transition-colors hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:border-zinc-500 dark:text-zinc-300 dark:hover:border-blue-300 dark:hover:bg-zinc-900 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
          >
            Kembali ke atas
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
