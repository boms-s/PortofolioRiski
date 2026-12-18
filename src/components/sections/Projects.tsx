"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";
import { GitHubIcon } from "../ui/TechIcons";

type GalleryItem = {
  label: string;
  src: string;
};

type Project = {
  name: string;
  description: string;
  technologies: string[];
  cover: string;
  gallery: GalleryItem[];
  githubUrl: string;
};

const projects: Project[] = [
  {
    name: "Kantin Pintar",
    description:
      "Website pemesanan makanan yang dirancang untuk mempermudah pengguna melihat menu dan melakukan pemesanan.",
    technologies: ["Next.js", "MySQL", "Tailwind CSS"],
    cover: "/projects/kantin-pintar/cover.jpg",
    gallery: [
      { label: "Login", src: "/projects/kantin-pintar/login.jpg" },
      { label: "Dashboard", src: "/projects/kantin-pintar/dashboard.jpg" },
      { label: "Menu", src: "/projects/kantin-pintar/menu.jpg" },
      { label: "Checkout", src: "/projects/kantin-pintar/checkout.jpg" },
    ],
    githubUrl: "https://github.com/boms-s",
  },
  {
    name: "SIM Karyawan",
    description:
      "Aplikasi manajemen data karyawan yang dibuat untuk mengelola informasi karyawan secara terstruktur.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    cover: "/projects/sim-karyawan/coverkar.jpg",
    gallery: [
      { label: "Login", src: "/projects/sim-karyawan/coverkar.jpg" },
      { label: "Data Karyawan", src: "/projects/sim-karyawan/datakar.jpg" },
      { label: "Tambah Karyawan", src: "/projects/sim-karyawan/tambahkar.jpg" },
      { label: "Detail Karyawan", src: "/projects/sim-karyawan/detailkar.jpg" },
      { label: "Edit Karyawan", src: "/projects/sim-karyawan/editkar.jpg" },
    ],
    githubUrl: "https://github.com/boms-s",
  },
  {
    name: "AI ChatBot",
    description:
      "Aplikasi chatbot berbasis AI yang dibangun menggunakan Python, Streamlit, dan Google Gemini API untuk memberikan percakapan real-time dengan antarmuka yang responsif dan mudah digunakan.",
    technologies: ["Python", "Streamlit", "Google Gemini API", "Generative AI"],
    cover: "/projects/ai.chatbotmahasiswa/chatbot.jpg",
    gallery: [
      {
        label: "Chatbot Interface",
        src: "/projects/ai.chatbotmahasiswa/chatbot.jpg",
      },
    ],
    githubUrl: "https://github.com/boms-s",
  },
];

export default function Projects() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(
    null
  );
  const [activeScreenshotIndex, setActiveScreenshotIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeProject =
    activeProjectIndex !== null ? projects[activeProjectIndex] : null;

  useEffect(() => {
    if (activeProjectIndex === null) return;

    const currentGalleryLength = projects[activeProjectIndex].gallery.length;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProjectIndex(null);
      } else if (event.key === "ArrowRight" && currentGalleryLength > 1) {
        setActiveScreenshotIndex((prev) => (prev + 1) % currentGalleryLength);
      } else if (event.key === "ArrowLeft" && currentGalleryLength > 1) {
        setActiveScreenshotIndex(
          (prev) => (prev - 1 + currentGalleryLength) % currentGalleryLength
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProjectIndex]);

  const openProjectGallery = (projectIndex: number) => {
    setActiveScreenshotIndex(0);
    setActiveProjectIndex(projectIndex);
  };

  const closeGallery = () => {
    setActiveProjectIndex(null);
  };

  const showPrevScreenshot = () => {
    if (!activeProject) return;
    setActiveScreenshotIndex(
      (prev) =>
        (prev - 1 + activeProject.gallery.length) % activeProject.gallery.length
    );
  };

  const showNextScreenshot = () => {
    if (!activeProject) return;
    setActiveScreenshotIndex(
      (prev) => (prev + 1) % activeProject.gallery.length
    );
  };

  const featuredProject = projects[0];
  const secondaryProjects = projects.slice(1);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F8FAFF] px-4 py-20 transition-colors duration-200 dark:bg-[#081124] sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-3xl">
          <SectionBadge>Projects</SectionBadge>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-4xl">
            Project utama yang mewakili{" "}
            <span className="text-[#285BC7] dark:text-[#6CA2FF]">
              fokus pengembangan saya.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF] sm:text-lg">
            Saat ini saya menampilkan tiga project utama yang mencerminkan
            pengalaman saya dalam membangun solusi web yang fungsional dan mudah
            digunakan.
          </p>
        </Reveal>

        {/* Varied Bento Grid: Featured wide horizontal card + 2 vertical cards */}
        <div className="mt-12 grid gap-7 lg:grid-cols-12">
          {/* Featured Project #1 (Full-width horizontal split) */}
          <Reveal className="lg:col-span-12">
            <article className="card-soft card-soft-hover group overflow-hidden rounded-[1.75rem]">
              <div className="grid lg:grid-cols-12">
                <div className="relative min-h-[260px] overflow-hidden bg-[#EAF1FF] dark:bg-[#13244A] sm:min-h-[340px] lg:col-span-7">
                  <Image
                    src={featuredProject.cover}
                    alt={`${featuredProject.name} cover`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#142B59]/85 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                    <Images size={13} />
                    <span>{featuredProject.gallery.length} Screens</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#EEF4FF] px-3 py-1 text-xs font-semibold text-[#285BC7] dark:bg-[#162A52] dark:text-[#82B1FF]">
                      Featured Project
                    </span>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#142B59] dark:text-[#F1F5FF] sm:text-[1.75rem]">
                      {featuredProject.name}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
                      {featuredProject.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#DCE6F9] bg-[#F4F8FF] px-3 py-1.5 text-xs font-semibold text-[#142B59] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#C7DCFF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openProjectGallery(0)}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#142B59] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#285BC7] dark:bg-[#285BC7] dark:hover:bg-[#386EE0]"
                    >
                      <span>View Project</span>
                      <ArrowRight size={15} />
                    </button>
                    <a
                      href={featuredProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4E0F4] bg-white px-5 py-2.5 text-sm font-semibold text-[#142B59] transition-all duration-200 hover:border-[#285BC7]/50 hover:bg-[#EEF4FF] dark:border-[#243B6B] dark:bg-[#162A52]/60 dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#162A52]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary Projects (#2 and #3) */}
          {secondaryProjects.map((project, idx) => {
            const actualIndex = idx + 1;
            return (
              <Reveal
                key={project.name}
                delay={idx * 0.08}
                className="lg:col-span-6"
              >
                <article className="card-soft card-soft-hover group flex h-full flex-col overflow-hidden rounded-[1.75rem]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAF1FF] dark:bg-[#13244A]">
                    <Image
                      src={project.cover}
                      alt={`${project.name} cover`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#142B59]/85 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      <Images size={13} />
                      <span>
                        {project.gallery.length}{" "}
                        {project.gallery.length > 1 ? "Screens" : "Screen"}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-[#142B59] dark:text-[#F1F5FF] sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#64718A] dark:text-[#9FB0CF] sm:text-base">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#DCE6F9] bg-[#F4F8FF] px-3 py-1 text-xs font-semibold text-[#142B59] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#C7DCFF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#EEF2FA] pt-5 dark:border-[#1E335C]">
                      <button
                        type="button"
                        onClick={() => openProjectGallery(actualIndex)}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#285BC7] transition-colors hover:text-[#142B59] dark:text-[#7AA8FF] dark:hover:text-white"
                      >
                        <span>View Project</span>
                        <ArrowRight
                          size={15}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </button>

                      <span
                        className="text-[#DCE6F9] dark:text-[#243B6B]"
                        aria-hidden="true"
                      >
                        |
                      </span>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#64718A] transition-colors hover:text-[#142B59] dark:text-[#9FB0CF] dark:hover:text-white"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Gallery Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeGallery();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081124]/80 p-4 backdrop-blur-xs sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-gallery-title"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 12 }
              }
              transition={{ duration: 0.2 }}
              className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[1.75rem] border border-[#E2E9F5] bg-white shadow-2xl dark:border-[#243B6B] dark:bg-[#0D1A35]"
            >
              <div className="sticky top-0 z-10 flex items-start justify-between border-b border-[#E2E9F5] bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-[#1E335C] dark:bg-[#0D1A35]/95">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#285BC7] dark:text-[#7AA8FF]">
                    Project Gallery
                  </p>
                  <h3
                    id="project-gallery-title"
                    className="mt-1 text-xl font-extrabold text-[#142B59] dark:text-[#F1F5FF] sm:text-2xl"
                  >
                    {activeProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeGallery}
                  aria-label="Close project gallery"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E9F5] bg-[#F8FAFF] text-[#142B59] transition hover:border-[#BFD2F5] hover:bg-[#EEF4FF] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#1E386B]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-[1.8fr_1fr] lg:p-8">
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-2xl border border-[#E2E9F5] bg-[#F4F7FE] dark:border-[#1E335C] dark:bg-[#081124]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={activeProject.gallery[activeScreenshotIndex].src}
                        alt={`${activeProject.name} ${activeProject.gallery[activeScreenshotIndex].label}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 60vw"
                        className="object-contain p-2"
                      />
                    </div>

                    {activeProject.gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={showPrevScreenshot}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#E2E9F5] bg-white/95 p-2 text-[#142B59] shadow-md transition hover:bg-[#142B59] hover:text-white dark:border-[#243B6B] dark:bg-[#101F3F]/95 dark:text-[#F1F5FF] dark:hover:bg-[#285BC7]"
                        >
                          <ChevronLeft size={18} />
                        </button>
                        <button
                          type="button"
                          onClick={showNextScreenshot}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#E2E9F5] bg-white/95 p-2 text-[#142B59] shadow-md transition hover:bg-[#142B59] hover:text-white dark:border-[#243B6B] dark:bg-[#101F3F]/95 dark:text-[#F1F5FF] dark:hover:bg-[#285BC7]"
                        >
                          <ChevronRight size={18} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="rounded-2xl border border-[#E2E9F5] bg-[#F8FAFF] p-4 dark:border-[#1E335C] dark:bg-[#101F3F]">
                    <p className="text-sm font-bold text-[#142B59] dark:text-[#F1F5FF]">
                      {activeProject.gallery[activeScreenshotIndex].label}
                    </p>
                    <p className="mt-1 text-sm text-[#64718A] dark:text-[#9FB0CF]">
                      Lihat detail tampilan {activeProject.name.toLowerCase()}{" "}
                      di layar utama.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div className="rounded-2xl border border-[#E2E9F5] bg-[#F8FAFF] p-5 dark:border-[#1E335C] dark:bg-[#101F3F]">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#285BC7] dark:text-[#7AA8FF]">
                      Screenshots ({activeScreenshotIndex + 1}/
                      {activeProject.gallery.length})
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                      {activeProject.gallery.map((item, itemIndex) => {
                        const isActive = itemIndex === activeScreenshotIndex;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => setActiveScreenshotIndex(itemIndex)}
                            aria-label={`Tampilkan ${item.label} screenshot`}
                            className={`overflow-hidden rounded-xl border p-1.5 text-left transition focus:outline-none focus:ring-2 focus:ring-[#285BC7] ${
                              isActive
                                ? "border-[#285BC7] bg-[#EEF4FF] shadow-xs dark:border-[#5B92FF] dark:bg-[#1A3263]"
                                : "border-[#E2E9F5] bg-white hover:border-[#BFD2F5] dark:border-[#1E335C] dark:bg-[#0C1832] dark:hover:border-[#3A64B8]"
                            }`}
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#F4F7FE] dark:bg-[#081124]">
                              <Image
                                src={item.src}
                                alt={item.label}
                                fill
                                sizes="160px"
                                className="object-cover"
                              />
                            </div>
                            <p
                              className={`mt-1.5 truncate px-1 text-xs font-semibold ${
                                isActive
                                  ? "text-[#285BC7] dark:text-[#8FB7FF]"
                                  : "text-[#64718A] dark:text-[#9FB0CF]"
                              }`}
                            >
                              {item.label}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E2E9F5] bg-[#F8FAFF] p-5 dark:border-[#1E335C] dark:bg-[#101F3F]">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#285BC7] dark:text-[#7AA8FF]">
                      Technologies used
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2">
                      {activeProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#DCE6F9] bg-white px-3 py-1 text-xs font-semibold text-[#142B59] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#C7DCFF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
