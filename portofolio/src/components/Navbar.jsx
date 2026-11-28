"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "home", href: "#home", label: "Beranda" },
  { id: "pendidikan", href: "#pendidikan", label: "Pendidikan" },
  { id: "pengalaman", href: "#pengalaman", label: "Pengalaman" },
  { id: "project", href: "#project", label: "Proyek" },
  { id: "keahlian", href: "#keahlian", label: "Keahlian" },
  { id: "sertifikasi", href: "#sertifikasi", label: "Sertifikasi" },
  { id: "kontak", href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        scrollableHeight > 0
          ? Math.min((window.scrollY / scrollableHeight) * 100, 100)
          : 0
      );

      let currentSection = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 140) {
          currentSection = item.id;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-1 bg-zinc-200/70 dark:bg-zinc-800/70"
        role="progressbar"
        aria-label="Progres membaca halaman"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
      >
        <div
          className="h-full bg-blue-600 transition-[width] duration-150 dark:bg-blue-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <nav
        className="sticky top-2 z-50 mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-3 sm:top-3 sm:px-6 lg:px-8"
        aria-label="Menu Utama"
      >
      <div className="hidden max-w-full items-center justify-center gap-0.5 rounded-xl border border-zinc-200 bg-white p-1 shadow-sm sm:flex dark:border-zinc-800 dark:bg-zinc-900">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`inline-flex min-h-[44px] items-center justify-center rounded-lg px-2.5 py-2 text-xs font-medium transition-colors duration-200 md:px-3.5 md:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                isActive
                  ? "bg-blue-700 font-semibold text-white dark:bg-blue-400 dark:text-zinc-950"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              }`}
              aria-current={isActive ? "location" : undefined}
            >
              {item.label}
            </a>
          );
        })}
      </div>

      <div className="relative flex items-center gap-2 sm:hidden">
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-sm font-semibold text-zinc-800 shadow-sm transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          {isMenuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
          {isMenuOpen ? "Tutup" : "Menu"}
        </button>
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 top-full mt-2 grid min-w-48 gap-1 rounded-xl border border-zinc-200 bg-white p-2 shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? "bg-blue-700 font-semibold text-white dark:bg-blue-400 dark:text-zinc-950"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </div>

      <ThemeToggle />
      </nav>
    </>
  );
}
