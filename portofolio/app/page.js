import Navbar from "../src/components/Navbar";
import Hero from "../src/components/Hero";
import Education from "../src/components/Education";
import Experience from "../src/components/Experience";
import Projects from "../src/components/Projects";
import Skills from "../src/components/Skills";
import Certifications from "../src/components/Certifications";
import Contact from "../src/components/Contact";
import Footer from "../src/components/Footer";
import ParallaxController from "../src/components/ParallaxController";
import portfolioData from "../src/data/portfolioData";

export default function Home() {
  const {
    profile,
    education,
    workExperiences,
    organizationAndTeaching,
    projects,
    skills,
    certifications,
  } = portfolioData;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 antialiased selection:bg-blue-100 selection:text-blue-950 dark:bg-zinc-950 dark:text-zinc-50 dark:selection:bg-blue-900 dark:selection:text-blue-50">
      <Navbar />
      <ParallaxController />

      <main id="main-content">
        <Hero profile={profile} />

        <section
          id="pendidikan"
          aria-labelledby="education-heading"
          data-parallax-section
          className="relative scroll-mt-24 overflow-hidden border-b border-zinc-200/80 bg-zinc-50/50 py-16 transition-colors sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
              01 / Latar akademik
            </p> */}
            <h2
              id="education-heading"
              className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
            >
              Pendidikan
            </h2>
            <Education education={education} />
          </div>
        </section>

        <Experience
          workExperiences={workExperiences}
          organizationAndTeaching={organizationAndTeaching}
        />

        <Projects projects={projects} />

        <section
          id="keahlian"
          aria-labelledby="skills-heading"
          data-parallax-section
          className="scroll-mt-24 overflow-hidden border-b border-zinc-200/80 bg-zinc-50/60 py-16 transition-colors sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
              04 / Toolkit
            </p> */}
            <h2
              id="skills-heading"
              className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50"
            >
              Keahlian
            </h2>
            <Skills skills={skills} />
          </div>
        </section>

        <section
          id="sertifikasi"
          aria-labelledby="certifications-heading"
          data-parallax-section
          className="scroll-mt-24 border-b border-zinc-200/80 bg-white py-16 transition-colors sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-300">
              05 / Pembelajaran berkelanjutan
            </p> */}
            <h2
              id="certifications-heading"
              className="sr-only"
            >
              Sertifikasi
            </h2>
            <Certifications certifications={certifications} />
          </div>
        </section>

        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
