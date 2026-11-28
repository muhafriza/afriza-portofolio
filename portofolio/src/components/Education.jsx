import SafeImage from "./SafeImage";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

/**
 * Education component presenting academic credentials and GPA.
 *
 * @param {Object} props
 * @param {import('../data/portfolioData').EducationItem[]} props.education
 */
export default function Education({ education }) {
  return (
    <div className="mt-6">
      <div className="space-y-4">
        {education.map((item) => (
          <article
            key={item.id}
            className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-950/5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-blue-900"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-blue-400 to-emerald-400 opacity-70 transition-opacity group-hover:opacity-100"
            />
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <SafeImage
                  src={item.logo}
                  alt={`Logo ${item.institution}`}
                  fallbackText="ASTRA"
                  fallbackIcon={<GraduationCap className="h-5 w-5" aria-hidden="true" />}
                  aspectRatio="aspect-square"
                  parallaxSpeed={0.045}
                  parallaxMax={16}
                  className="h-12 w-12 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-2xs"
                />

                <div>
                  <h3 className="text-base font-bold text-zinc-900 sm:text-lg dark:text-zinc-50">
                    {item.institution}
                  </h3>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {item.degree} {item.major}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                      {item.period}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 self-start rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                <Award className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>IPK {item.gpa} / {item.maxGpa}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
