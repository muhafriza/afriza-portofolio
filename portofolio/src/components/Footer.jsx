"use client";

import { ArrowUp } from "lucide-react";

const FOOTER_LINKS = [
  { href: "#home", label: "Beranda" },
  { href: "#pendidikan", label: "Pendidikan" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#project", label: "Proyek" },
  { href: "#sertifikasi", label: "Sertifikasi" },
  { href: "#kontak", label: "Kontak" },
];

export default function Footer({ name }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-8 transition-colors dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="text-base font-bold text-zinc-900 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-50 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
            >
              {name}
            </a>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Web & Mobile Application Developer
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="min-h-11 py-3 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md px-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-300 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
          >
            Kembali ke atas
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="border-t border-zinc-200 pt-5 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          © {new Date().getFullYear()} {name}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
