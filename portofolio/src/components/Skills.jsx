"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Code2, Database, Palette, Network, UserCheck, ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Skills section displaying categorized Hard Skills in a smooth
 * horizontal slider layout ("geser kesamping") and a dedicated Soft Skills block.
 *
 * @param {Object} props
 * @param {import('../data/portfolioData').SkillsData} props.skills
 */
export default function Skills({ skills }) {
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);

  const categories = [
    {
      title: "Programming & Frameworks",
      icon: <Code2 className="h-4 w-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />,
      items: skills.programmingAndFrameworks,
    },
    {
      title: "Database Management",
      icon: <Database className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />,
      items: skills.database,
    },
    {
      title: "UI/UX Design",
      icon: <Palette className="h-4 w-4 text-purple-600 dark:text-purple-400" aria-hidden="true" />,
      items: skills.design,
    },
    {
      title: "Networking & Productivity",
      icon: <Network className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />,
      items: skills.networkingAndOffice,
    },
  ];

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      const cardWidth = 320;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveScrollIndex(Math.min(Math.max(index, 0), categories.length - 1));
    }
  }, [categories.length]);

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
      const scrollAmount = direction === "left" ? -320 : 320;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="">
      {/* Header with Title and Horizontal Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          {/* <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Keahlian Teknis (Hard Skills)
          </h3> */}
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Penguasaan bahasa pemrograman, framework modern, basis data, dan alat penunjang pengembangan sistem.
          </p>
        </div>

        {/* Scroll Controls */}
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
            aria-label="Geser ke kategori keahlian sebelumnya"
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
            aria-label="Geser ke kategori keahlian berikutnya"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontal Hard Skills Slider ("geser kesamping") */}
      <div
        ref={scrollContainerRef}
        role="region"
        aria-label="Daftar Kategori Keahlian Geser Kesamping"
        tabIndex={0}
        className="mt-6 flex gap-5 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-hidden"
        style={{ scrollbarWidth: "thin" }}
      >
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="group/skill relative w-[280px] shrink-0 snap-start flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 sm:w-[320px] sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-900"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-500 to-emerald-400 transition-transform duration-300 group-hover/skill:scale-x-100"
            />
            <div>
              <div className="flex items-center gap-2.5">
                <div
                  data-parallax="0.05"
                  data-parallax-max="12"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 shadow-2xs"
                >
                  {cat.icon}
                </div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
                  {cat.title}
                </h4>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="rounded-lg border border-zinc-200/90 bg-zinc-50/80 px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Pagination Dots */}
      {/* <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
        {categories.map((_, dotIdx) => (
          <span
            key={dotIdx}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              activeScrollIndex === dotIdx
                ? "w-6 bg-zinc-900 dark:bg-zinc-100"
                : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
            }`}
          />
        ))}
      </div> */}

      {/* Soft Skills Dedicated Block */}
      <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 shadow-2xs transition-all hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700">
        <div className="flex items-center gap-2.5">
          <div
            data-parallax="0.05"
            data-parallax-max="12"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400"
          >
            <UserCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
              Karakteristik & Soft Skills
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Kompetensi interpersonal dan etos kerja dalam kolaborasi tim pengembangan.
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {skills.softSkills.map((soft, sIdx) => (
            <span
              key={sIdx}
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300"
            >
              {soft}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
