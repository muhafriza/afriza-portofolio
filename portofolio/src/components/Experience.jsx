"use client";

import { useState, useEffect, useRef } from "react";
import SafeImage from "./SafeImage";
import { Briefcase, Users, Calendar, MapPin, CheckCircle2, Image as ImageIcon, X, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Experience section showcasing professional work/internships and organization/teaching
 * in a smooth horizontal slider layout ("geser kesamping") with accessible controls
 * and conditional photo gallery previews with lightbox modal.
 *
 * @param {Object} props
 * @param {import('../data/portfolioData').ExperienceItem[]} props.workExperiences
 * @param {import('../data/portfolioData').OrganizationTeachingItem[]} props.organizationAndTeaching
 */
export default function Experience({ workExperiences, organizationAndTeaching }) {
  const [activeTab, setActiveTab] = useState("work");
  const [lightboxImage, setLightboxImage] = useState(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);

  const items = activeTab === "work" ? workExperiences : organizationAndTeaching;

  useEffect(() => {
    const checkScroll = () => {
      const el = scrollContainerRef.current;
      if (el) {
        const { scrollLeft, scrollWidth, clientWidth } = el;
        setCanScrollLeft(scrollLeft > 10);
        setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

        const cardWidth = 460;
        const index = Math.round(scrollLeft / cardWidth);
        setActiveScrollIndex(Math.min(Math.max(index, 0), items.length - 1));
      }
    };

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
  }, [items, activeTab]);

  const handleScroll = (direction) => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = direction === "left" ? -460 : 460;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && lightboxImage) {
        setLightboxImage(null);
      }
    }
    if (lightboxImage) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxImage]);

  return (
    <section
      id="pengalaman"
      aria-labelledby="experience-heading"
      data-parallax-section
      className="relative scroll-mt-24 overflow-x-clip border-b border-zinc-200/80 bg-white py-14 transition-colors sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <span
        aria-hidden="true"
        data-parallax="-0.12"
        data-parallax-max="36"
        className="pointer-events-none absolute right-2 top-12 select-none text-[6rem] font-black leading-none tracking-tighter text-blue-700/15 will-change-transform sm:right-8 sm:top-8 sm:text-[9rem] dark:text-blue-300/15"
      >
        02
      </span>
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            02 / Perjalanan
          </p>
          <h2
            id="experience-heading"
            className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
          >
            Pengalaman
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Rekam jejak kontribusi profesional, magang industri, dan keaktifan organisasi.
          </p>
        </div>

        {/* Action Controls: Tabs & Horizontal Slider Arrows */}
        <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
          {/* Tab Switcher */}
          <div
            role="tablist"
            aria-label="Pilihan Kategori Pengalaman"
            className="inline-flex max-w-full p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
          >
            <button
              type="button"
              role="tab"
              id="tab-work"
              aria-controls="panel-work"
              aria-selected={activeTab === "work"}
              onClick={() => {
                setActiveTab("work");
                if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0;
              }}
              className={`min-h-[44px] flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                activeTab === "work"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              <span>Kerja & Magang</span>
              <span className="ml-1 rounded-full bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.5 text-2xs font-bold">
                {workExperiences.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-org"
              aria-controls="panel-org"
              aria-selected={activeTab === "organization"}
              onClick={() => {
                setActiveTab("organization");
                if (scrollContainerRef.current) scrollContainerRef.current.scrollLeft = 0;
              }}
              className={`min-h-[44px] flex items-center gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                activeTab === "organization"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Organisasi</span>
              <span className="ml-1 rounded-full bg-zinc-200 dark:bg-zinc-700 px-1.5 py-0.5 text-2xs font-bold">
                {organizationAndTeaching.length}
              </span>
            </button>
          </div>

          {/* Slider Prev/Next Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-2xs transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 ${
                canScrollLeft
                  ? "hover:bg-zinc-100 hover:text-zinc-950 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Geser ke pengalaman sebelumnya"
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
              aria-label="Geser ke pengalaman berikutnya"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Experience Horizontal Scroll Slider ("geser kesamping") */}
      <div
        ref={scrollContainerRef}
        role="tabpanel"
        id={activeTab === "work" ? "panel-work" : "panel-org"}
        aria-labelledby={activeTab === "work" ? "tab-work" : "tab-org"}
        tabIndex={0}
        className="mt-6 flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-hidden"
        style={{ scrollbarWidth: "thin" }}
      >
        {items.map((item, index) => {
          const organizationName = item.company || item.organization;
          const fallbackLetters = organizationName
            ? organizationName
                .split(" ")
                .filter((w) => w.length > 2)
                .slice(0, 3)
                .map((w) => w[0])
                .join("")
            : "EXP";

          return (
            <article
              key={item.id}
              className="relative w-[310px] shrink-0 snap-start flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 sm:w-[440px] sm:p-7 md:w-[480px] dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-900"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 opacity-70"
              />
              <span
                aria-hidden="true"
                data-parallax={index % 2 === 0 ? "0.1" : "-0.1"}
                data-parallax-max="24"
                className="pointer-events-none absolute right-5 top-12 select-none text-7xl font-black leading-none tracking-tighter text-blue-700/10 will-change-transform dark:text-blue-300/10"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="relative z-10">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <SafeImage
                      src={item.logo}
                      alt={`Logo ${organizationName}`}
                      fallbackText={fallbackLetters}
                      fallbackIcon={<Briefcase className="h-5 w-5" aria-hidden="true" />}
                      aspectRatio="aspect-square"
                      parallaxSpeed={0.08}
                      parallaxMax={22}
                      className="h-12 w-12 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-2xs shrink-0"
                    />

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50 line-clamp-1">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                        {organizationName}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          {item.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                          {item.period}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="self-start rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {item.type === "internship"
                      ? "Magang"
                      : item.type === "teaching"
                      ? "Pengajar"
                      : "Organisasi"}
                  </span>
                </div>

                {/* Responsibilities list */}
                <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
                    Tanggung Jawab & Kontribusi Utama:
                  </p>
                  <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                    {item.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 dark:text-emerald-500 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-xs sm:text-sm">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Gallery Section - rendered if gallery has items */}
              {item.gallery && item.gallery.length > 0 && (
                <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-2.5">
                    <ImageIcon className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    <span>Dokumentasi Kegiatan ({item.gallery.length} foto)</span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {item.gallery.map((imgSrc, imgIdx) => (
                      <button
                        key={imgIdx}
                        type="button"
                        onClick={() => setLightboxImage(imgSrc)}
                        className="group relative h-16 w-24 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700 transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
                        aria-label={`Lihat dokumentasi ${organizationName} foto ke-${imgIdx + 1}`}
                      >
                        <SafeImage
                          src={imgSrc}
                          alt={`Dokumentasi ${organizationName}`}
                          aspectRatio="aspect-video"
                          parallaxSpeed={0.1}
                          parallaxMax={24}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-2xs font-semibold">
                          Perbesar
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Carousel Pagination Dots */}
      {items.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
          {items.map((_, dotIdx) => (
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
      )}

      {/* Lightbox Modal for Activity Photos */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-zinc-950 p-2 shadow-2xl border border-zinc-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-zinc-900/90 text-white hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-blue-500 cursor-pointer"
              aria-label="Tutup pratinjau gambar"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <h4 id="lightbox-title" className="sr-only">
              Pratinjau Foto Kegiatan
            </h4>
            <div className="flex items-center justify-center">
              <SafeImage
                src={lightboxImage}
                alt="Dokumentasi kegiatan diperbesar"
                aspectRatio="aspect-auto"
                className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
