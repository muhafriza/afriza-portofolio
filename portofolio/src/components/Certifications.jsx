"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import SafeImage from "./SafeImage";
import { Award, Calendar, Building2, X, ZoomIn, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

/**
 * Certifications section displaying accredited credentials in a smooth
 * horizontal slider layout ("geser kesamping") with touch-snapping,
 * accessible keyboard/arrow controls, and an interactive image lightbox.
 *
 * @param {Object} props
 * @param {import('../data/portfolioData').CertificationItem[]} props.certifications
 */
export default function Certifications({ certifications }) {
  const [selectedCert, setSelectedCert] = useState(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      const cardWidth = 330;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveScrollIndex(Math.min(Math.max(index, 0), certifications.length - 1));
    }
  }, [certifications.length]);

  useEffect(() => {
    checkScroll();
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = direction === "left" ? -340 : 340;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && selectedCert) {
        setSelectedCert(null);
      }
    }
    if (selectedCert) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <div>
      {/* Header with Title and Horizontal Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Sertifikasi & Pelatihan
          </h3>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Kredensial dan sertifikat pelatihan yang telah diperoleh untuk memvalidasi kompetensi di bidang jaringan dan rekayasa perangkat lunak.
          </p>
        </div>

        {/* Scroll Action Buttons */}
        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            disabled={!canScrollLeft}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 ${
              canScrollLeft
                ? "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
                : "opacity-40 cursor-not-allowed"
            }`}
            aria-label="Geser ke sertifikat sebelumnya"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll("right")}
            disabled={!canScrollRight}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 ${
              canScrollRight
                ? "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
                : "opacity-40 cursor-not-allowed"
            }`}
            aria-label="Geser ke sertifikat berikutnya"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Carousel ("geser kesamping") */}
      <div
        ref={scrollContainerRef}
        role="region"
        aria-label="Daftar Sertifikasi Geser Kesamping"
        tabIndex={0}
        className="mt-6 flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-hidden"
        style={{ scrollbarWidth: "thin" }}
      >
        {certifications.map((cert) => {
          const hasImage = Boolean(cert.image);

          return (
            <article
              key={cert.id}
              className="group relative w-[290px] shrink-0 snap-start flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 sm:w-[320px] dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-900"
            >
              <div>
                {/* 16:10 Aspect Ratio Credential Slot */}
                <button
                  type="button"
                  onClick={() => hasImage && setSelectedCert(cert)}
                  disabled={!hasImage}
                  aria-label={hasImage ? `Perbesar sertifikat ${cert.title}` : undefined}
                  className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-zinc-200 bg-zinc-900 p-3 text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-400 disabled:cursor-default dark:border-zinc-800"
                >
                  <div className="w-full h-full rounded-xl border border-dashed border-zinc-700/80 bg-zinc-950/80 p-3 flex flex-col items-center justify-between text-center relative overflow-hidden">
                    <SafeImage
                      src={cert.image}
                      alt={`Sertifikat ${cert.title}`}
                      aspectRatio="aspect-auto"
                      parallaxSpeed={0.05}
                      parallaxMax={18}
                      fallbackIcon={
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <Award className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="text-2xs font-semibold text-zinc-400">
                            Sertifikat
                          </span>
                          <p className="text-xs font-bold text-zinc-100 line-clamp-2 max-w-[220px]">
                            {cert.title}
                          </p>
                        </div>
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
                    />

                    {hasImage && (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold gap-1.5 backdrop-blur-2xs">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                        <span>Perbesar Sertifikat</span>
                      </div>
                    )}
                  </div>
                </button>

                {/* Card Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                    <span className="truncate">{cert.issuer}</span>
                    <span aria-hidden="true">•</span>
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                    <span>{cert.issueDate}</span>
                  </div>

                  <h4 className="mt-2 text-base font-bold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {cert.title}
                  </h4>
                </div>
              </div>

              {/* Status Badge */}
              <div className="border-t border-zinc-100 px-5 py-3 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>Sertifikat</span>
                </span>
                {hasImage && (
                  <span className="text-2xs font-semibold text-blue-600 dark:text-blue-400">
                  Klik untuk zoom
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Carousel Pagination Dots */}
      {/* {certifications.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
          {certifications.map((_, dotIdx) => (
            <span
              key={dotIdx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeScrollIndex === dotIdx
                  ? "w-6 bg-zinc-900 dark:bg-zinc-100"
                  : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
              }`}
            />
          ))}
        </div>
      )} */}

      {/* Lightbox Modal for Certificate Image Zoom */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl bg-zinc-950 p-6 border border-zinc-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-zinc-900/90 text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
              aria-label="Tutup preview sertifikat"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Certificate Header */}
            <div className="mb-4 pr-12">
              <h4 id="cert-modal-title" className="text-lg font-bold text-white">
                {selectedCert.title}
              </h4>
              <p className="text-xs text-zinc-400 mt-0.5">
                Penerbit: {selectedCert.issuer} • Tanggal: {selectedCert.issueDate}
              </p>
            </div>

            {/* High-resolution preview */}
            <div className="flex items-center justify-center max-h-[75vh] overflow-auto rounded-2xl bg-black/40 p-2">
              <SafeImage
                src={selectedCert.image}
                alt={`Detail Sertifikat ${selectedCert.title}`}
                aspectRatio="aspect-auto"
                className="max-h-[70vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
