"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import SafeImage from "./SafeImage";
import { Code2, Calendar, Building2, ExternalLink, X, ArrowUpRight, Layers, ChevronLeft, ChevronRight, Globe } from "lucide-react";

/**
 * Projects section featuring interactive technology filtering with counts,
 * simulated browser frames for thumbnails, a smooth horizontal slider layout,
 * and an executive modal dialog for in-depth project inspection.
 *
 * @param {Object} props
 * @param {import('../data/portfolioData').ProjectItem[]} props.projects
 */
export default function Projects({ projects }) {
  const [selectedTech, setSelectedTech] = useState("Semua");
  const [activeProject, setActiveProject] = useState(null);
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeScrollIndex, setActiveScrollIndex] = useState(0);

  // Compute unique popular tech tags with counts directly from projects
  const availableTags = useMemo(() => {
    const popularKeys = ["Laravel", "React.js", "ASP.NET Core", "Java Spring Boot", "Angular", "MySQL", "SQL Server"];
    const tags = [{ label: "Semua", count: projects.length }];

    popularKeys.forEach((key) => {
      const count = projects.filter((proj) =>
        proj.technologies.some((t) => t.toLowerCase().includes(key.toLowerCase()))
      ).length;
      if (count > 0) {
        tags.push({ label: key, count });
      }
    });

    return tags;
  }, [projects]);

  // Filter projects based on active selection
  const filteredProjects = useMemo(() => {
    if (selectedTech === "Semua") return projects;
    return projects.filter((proj) =>
      proj.technologies.some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()))
    );
  }, [projects, selectedTech]);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);

      // Approximate current index for pagination dots
      const cardWidth = 380;
      const index = Math.round(scrollLeft / cardWidth);
      setActiveScrollIndex(Math.min(Math.max(index, 0), filteredProjects.length - 1));
    }
  }, [filteredProjects.length]);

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
      const scrollAmount = direction === "left" ? -390 : 390;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Handle modal escape key and body scroll lock
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && activeProject) {
        setActiveProject(null);
      }
    }
    if (activeProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="project"
      aria-labelledby="project-heading"
      data-parallax-section
      className="scroll-mt-24 overflow-hidden border-b border-zinc-200/80 bg-white py-16 transition-colors sm:scroll-mt-28 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            {/* <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
              03 / Karya pilihan
            </p> */}
            <h2
              id="project-heading"
              className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
            >
              Project
            </h2>
            <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400 max-w-2xl text-pretty">
              Kumpulan aplikasi web produksi dan sistem informasi yang dikembangkan dengan fokus pada efisiensi proses bisnis, skalabilitas, dan keandalan data.
            </p>
          </div>

          {/* Horizontal Slider Controls */}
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
              aria-label="Geser ke proyek sebelumnya"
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
              aria-label="Geser ke proyek berikutnya"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Tech Stack Filter Pills with Counter Badges */}
        <div className="mt-7 flex flex-wrap items-center gap-2" role="group" aria-label="Filter berdasarkan teknologi">
          {availableTags.map((tag) => {
            const isSelected = selectedTech === tag.label;
            return (
              <button
                key={tag.label}
                type="button"
                onClick={() => setSelectedTech(tag.label)}
                aria-pressed={isSelected}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  isSelected
                    ? "bg-blue-700 text-white font-semibold shadow-md shadow-blue-900/15 dark:bg-blue-300 dark:text-zinc-950"
                    : "border border-zinc-200 bg-white/80 text-zinc-700 hover:border-blue-300 hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-850 dark:text-zinc-300 dark:hover:border-blue-900 dark:hover:bg-zinc-800"
                }`}
              >
                <span>{tag.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-2xs font-bold ${
                    isSelected
                      ? "bg-white/20 text-white dark:bg-zinc-900/20 dark:text-zinc-950"
                      : "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {tag.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Horizontal Project Slider ("geser kesamping") */}
        <div
          ref={scrollContainerRef}
          role="region"
          aria-label="Daftar Proyek Geser Kesamping"
          tabIndex={0}
          className="mt-6 flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scroll-smooth focus:outline-hidden"
          style={{ scrollbarWidth: "thin" }}
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative w-[300px] shrink-0 snap-start flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 sm:w-[360px] md:w-[390px] dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-900"
            >
              <div>
                {/* 16:9 Thumbnail Slot with Browser Header Shell */}
                <div className="relative aspect-video w-full overflow-hidden bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex flex-col">
                  {/* Simulated Browser Chrome Top Bar */}
                  <div className="h-7 w-full bg-zinc-800/90 px-3 flex items-center justify-between border-b border-zinc-700/60">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="h-3.5 w-24 rounded-full bg-zinc-700/70 text-2xs text-zinc-400 flex items-center justify-center font-mono">
                      <span>app.internal</span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-zinc-600/40" />
                  </div>

                  <div className="flex-1 relative overflow-hidden bg-zinc-900/95">
                    <SafeImage
                      src={project.thumbnail}
                      alt={`Thumbnail ${project.title}`}
                      aspectRatio="aspect-auto"
                      parallaxSpeed={0.05}
                      parallaxMax={18}
                      fallbackIcon={
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-5 text-center bg-linear-to-b from-zinc-900 to-zinc-950">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            <Code2 className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <p className="text-sm font-bold text-zinc-100 line-clamp-1 max-w-[240px]">
                            {project.title}
                          </p>
                          <span className="text-2xs font-semibold text-zinc-400">
                            {project.institution}
                          </span>
                        </div>
                      }
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
                    />
                  </div>

                  <div className="absolute top-9 right-3 rounded-md bg-zinc-900/90 border border-zinc-700/80 px-2 py-0.5 text-2xs font-semibold text-white backdrop-blur-xs">
                    {project.type}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                    <span className="truncate">{project.institution}</span>
                    <span aria-hidden="true">•</span>
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-zinc-500" aria-hidden="true" />
                    <span>{project.period}</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-50 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-2xs font-semibold text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md bg-zinc-100 px-2 py-1 text-2xs font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              <div className="border-t border-zinc-100 bg-zinc-50/70 px-4 dark:border-zinc-800/60 dark:bg-zinc-900/30">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="group/action flex min-h-12 w-full items-center justify-between gap-2 text-left text-xs font-semibold text-zinc-700 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-300 dark:hover:text-blue-300 dark:focus-visible:outline-blue-300"
                >
                  <span>Pelajari detail</span>
                  <span className="inline-flex items-center gap-1 text-2xs font-medium text-zinc-500 transition-colors group-hover/action:text-blue-700 dark:text-zinc-400 dark:group-hover/action:text-blue-300">
                    Buka pratinjau
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/action:-translate-y-0.5 group-hover/action:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        {/* {filteredProjects.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-1.5" aria-hidden="true">
            {filteredProjects.map((_, dotIdx) => (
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
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-700 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-blue-600 dark:border-zinc-700 dark:bg-zinc-850 dark:text-zinc-200 dark:hover:bg-zinc-800 cursor-pointer"
              aria-label="Tutup jendela detail proyek"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Modal Visual Header with Browser Shell */}
            <div className="aspect-video w-full overflow-hidden rounded-2xl bg-zinc-900 mb-6 border border-zinc-200 dark:border-zinc-800 flex flex-col">
              <div className="h-7 w-full bg-zinc-800 px-3 flex items-center justify-between border-b border-zinc-700/60">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-400" />
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                </div>
                <div className="h-4 w-32 rounded-full bg-zinc-700 text-2xs text-zinc-300 flex items-center justify-center font-mono">
                  <span>app.internal/preview</span>
                </div>
                <span className="h-2 w-2" />
              </div>
              <div className="flex-1 relative overflow-hidden bg-zinc-950">
                <SafeImage
                  src={activeProject.thumbnail}
                  alt={`Screenshot ${activeProject.title}`}
                  aspectRatio="aspect-auto"
                  fallbackIcon={
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center bg-linear-to-b from-zinc-900 to-zinc-950">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <Code2 className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-semibold text-zinc-400">
                        {activeProject.type || "Web App"}
                      </span>
                      <p className="text-lg font-bold text-zinc-100">
                        {activeProject.title}
                      </p>
                    </div>
                  }
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 mb-2">
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                {activeProject.type}
              </span>
              <span>•</span>
              <span>{activeProject.institution}</span>
              <span>•</span>
              <span>{activeProject.period}</span>
            </div>

            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50"
            >
              {activeProject.title}
            </h3>

            <div className="mt-4 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
              <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-2">
                Deskripsi & Fitur Utama:
              </h4>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {activeProject.description}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
              <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-3">
                Teknologi & Lingkungan Pengembangan:
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="rounded-lg border border-zinc-200 bg-zinc-100/90 px-3 py-1.5 text-xs font-semibold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Screenshots Gallery in Modal */}
            {activeProject.screenshots && activeProject.screenshots.length > 0 && (
              <div className="mt-6 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                <h4 className="text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-3">
                  Tangkapan Layar Aplikasi:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeProject.screenshots.map((screen, sIdx) => (
                    <div
                      key={sIdx}
                      className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700"
                    >
                      <SafeImage
                        src={screen}
                        alt={`Screenshot ${activeProject.title} ${sIdx + 1}`}
                        aspectRatio="aspect-video"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
