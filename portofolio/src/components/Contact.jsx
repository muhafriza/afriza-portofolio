"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from "lucide-react";
import PaletteDots from "./PaletteDots";

export default function Contact({ profile }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const resetTimer = useRef(null);
  const whatsappUrl = `https://wa.me/${profile.phone.replace(/[^0-9]/g, "")}`;

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    if (resetTimer.current) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyStatus("idle"), 2000);
  };

  return (
    <section
      id="kontak"
      aria-labelledby="contact-heading"
      data-parallax-section
      className="relative isolate scroll-mt-32 overflow-hidden bg-[#064553] pt-28 pb-16 text-white transition-colors sm:pt-32 sm:pb-20 lg:pb-24"
    >
      <div
        aria-hidden="true"
        data-parallax="0.12"
        data-parallax-max="48"
        className="pointer-events-none absolute -right-24 top-8 h-72 w-72 rounded-full border border-blue-100/25 will-change-transform"
      />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-16 lg:px-8">
        <div>
          <PaletteDots variant="contact" className="mb-5" />
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            06 / Mari terhubung
          </p>
          <h2
            id="contact-heading"
            className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Mari terhubung dan berkolaborasi.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
            Terbuka untuk kesempatan kerja penuh waktu dan kolaborasi proyek
            pengembangan web maupun mobile.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {/* <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-100 px-5 text-sm font-semibold text-blue-950 transition-colors hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Kirim Email
            </a> */}
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/60 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Lihat CV
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 shadow-2xl shadow-black/10 backdrop-blur-sm sm:p-7">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-100 px-4 text-sm font-semibold text-blue-950 transition-colors hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Hubungi lewat WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <div className="mt-5 border-t border-white/20 pt-5">
            <p className="text-sm font-medium text-blue-100">Kirim email ke</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 max-w-full items-center gap-2 break-all text-lg font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:text-blue-100 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-xl"
              >
                {profile.email}
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
              {/* <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/50 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {copyStatus === "copied" ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span aria-live="polite" aria-atomic="true">
                  {copyStatus === "copied"
                    ? "Tersalin"
                    : copyStatus === "error"
                      ? "Gagal menyalin"
                      : "Salin email"}
                </span>
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
