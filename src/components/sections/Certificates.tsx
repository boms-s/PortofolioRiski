"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";

type Certificate = {
  title: string;
  org: string;
  image: string;
};

const certificates: Certificate[] = [
  {
    title: "CCNA",
    org: "Cisco Networking Academy",
    image: "/certificates/CCNA.jpg",
  },
  {
    title: "Python (Basic)",
    org: "HackerRank",
    image: "/certificates/HackerRank.jpg",
  },
  {
    title: "AI Fundamentals",
    org: "DataCamp",
    image: "/certificates/AIFUNDAMENTAL.jpg",
  },
  {
    title: "Foundations: Data, Data, Everywhere",
    org: "Google / Coursera",
    image: "/certificates/foundations-data-data-everywhere.jpg",
  },
  {
    title: "Foundations of Cybersecurity",
    org: "Google / Coursera",
    image: "/certificates/Foundations of Cybersecurity.jpg",
  },
  {
    title: "Foundations of Business Intelligence",
    org: "Google / Coursera",
    image: "/certificates/Foundations of Business Intelligence.jpg",
  },
  {
    title: "Introduction to Data Analytics",
    org: "IBM / Coursera",
    image: "/certificates/Introduction to Data Analytics.jpg",
  },
  {
    title: "Introduction to Software Engineering",
    org: "IBM / Coursera",
    image: "/certificates/Introduction to Software Engineering.jpg",
  },
  {
    title: "Supervised Machine Learning: Regression and Classification",
    org: "DeepLearning.AI / Stanford Online / Coursera",
    image: "/certificates/Supervised Machine Learning Regression and.jpg",
  },
  {
    title: "What is Data Science?",
    org: "IBM / Coursera",
    image: "/certificates/What is Data Science.jpg",
  },
];

export default function Certificates() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (openIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenIndex(null);
      } else if (e.key === "ArrowRight") {
        setOpenIndex((prev) =>
          prev === null ? null : (prev + 1) % certificates.length
        );
      } else if (e.key === "ArrowLeft") {
        setOpenIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + certificates.length) % certificates.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [openIndex]);

  const activeCertificate = openIndex !== null ? certificates[openIndex] : null;

  return (
    <section
      id="certificates"
      className="relative overflow-hidden bg-[#F8FAFF] px-4 py-20 transition-colors duration-200 dark:bg-[#081124] sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SectionBadge>Certificates</SectionBadge>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-4xl">
              Certificates
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF] sm:text-lg">
              Certificates and achievements from my learning journey and
              technical development.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE6F9] bg-white px-4 py-2 text-xs font-semibold text-[#142B59] shadow-xs dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#C7DCFF]">
            <Award
              size={15}
              className="text-[#285BC7] dark:text-[#6CA2FF]"
            />
            <span>{certificates.length} Verified Certificates</span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, idx) => (
            <Reveal key={cert.title} delay={(idx % 3) * 0.05}>
              <article className="card-soft card-soft-hover group flex h-full flex-col overflow-hidden rounded-[1.5rem]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(idx)}
                  aria-label={`View ${cert.title} certificate`}
                  className="flex h-full w-full flex-col p-4 text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#285BC7]/40"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E8EEF9] bg-[#F2F6FF] dark:border-[#1E335C] dark:bg-[#0D1A35]">
                    <Image
                      src={cert.image}
                      alt={`${cert.title} - ${cert.org}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#285BC7] dark:text-[#7AA8FF]">
                        {cert.org}
                      </p>
                      <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-snug text-[#142B59] dark:text-[#F1F5FF]">
                        {cert.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EEF2FA] pt-3 dark:border-[#1E335C]">
                      <span className="text-xs font-semibold text-[#64718A] transition-colors group-hover:text-[#285BC7] dark:text-[#9FB0CF] dark:group-hover:text-[#8FB7FF]">
                        View Certificate
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F8FF] text-[#285BC7] transition-all duration-200 group-hover:bg-[#142B59] group-hover:text-white dark:bg-[#162A52] dark:text-[#7AA8FF] dark:group-hover:bg-[#285BC7] dark:group-hover:text-white">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && openIndex !== null && (
          <motion.div
            key="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081124]/80 p-4 backdrop-blur-xs sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpenIndex(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-title"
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
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-[1.75rem] border border-[#E2E9F5] bg-white shadow-2xl dark:border-[#243B6B] dark:bg-[#0D1A35]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E9F5] px-6 py-4 dark:border-[#1E335C]">
                <div>
                  <p className="text-xs font-semibold text-[#285BC7] dark:text-[#7AA8FF]">
                    {activeCertificate.org}
                  </p>
                  <h3
                    id="certificate-title"
                    className="mt-1 text-lg font-extrabold text-[#142B59] dark:text-[#F1F5FF]"
                  >
                    {activeCertificate.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E2E9F5] bg-[#F8FAFF] text-[#142B59] transition hover:border-[#BFD2F5] hover:bg-[#EEF4FF] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#1E386B]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative bg-[#F4F7FE] p-4 dark:bg-[#081124] sm:p-6">
                <div className="relative mx-auto aspect-[16/11] max-h-[72vh] w-full max-w-3xl">
                  <Image
                    src={activeCertificate.image}
                    alt={`${activeCertificate.title} certificate`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-contain"
                  />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex(
                        (openIndex - 1 + certificates.length) %
                          certificates.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F9] bg-white px-4 py-2 text-xs font-semibold text-[#142B59] transition hover:border-[#285BC7] hover:text-[#285BC7] dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:text-[#8FB7FF]"
                  >
                    <ChevronLeft size={15} />
                    <span>Previous</span>
                  </button>

                  <span className="text-xs font-semibold text-[#64718A] dark:text-[#9FB0CF]">
                    {openIndex + 1} / {certificates.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex((openIndex + 1) % certificates.length)
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F9] bg-white px-4 py-2 text-xs font-semibold text-[#142B59] transition hover:border-[#285BC7] hover:text-[#285BC7] dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:text-[#8FB7FF]"
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
