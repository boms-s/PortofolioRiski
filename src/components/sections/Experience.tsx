"use client";

import Image from "next/image";
import { BriefcaseBusiness, CalendarRange } from "lucide-react";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";

type ExperienceItem = {
  badge: string;
  position: string;
  organization: string;
  period: string;
  description: string;
  image: string;
  imageAlt: string;
};

const experiences: ExperienceItem[] = [
  {
    badge: "Internship",
    position: "Data Entry & Web Developer Intern",
    organization: "Ministry of Marine Affairs and Fisheries (KKP)",
    period: "Sep 2026 – Dec 2026",
    description:
      "Handled employee data entry and developed a web-based personnel archive system to help store and retrieve employee documents digitally.",
    image: "/assets/experience/logo-kkp.jpg",
    imageAlt: "Ministry of Marine Affairs and Fisheries logo",
  },
  {
    badge: "Student Organization",
    position: "Oversight Division",
    organization:
      "Student Representative Council, Faculty of Computer Science (DPM Fasilkom)",
    period: "2025 – 2026",
    description:
      "Responsible for overseeing the execution of organizational work programs and ensuring activities follow established guidelines. Collaborated across divisions to support transparency, evaluation, and sound organizational governance.",
    image: "/assets/experience/dpm.jpg",
    imageAlt: "DPM Fasilkom logo",
  },
  {
    badge: "Student Organization",
    position: "Human Resource Development Division (PSDM)",
    organization: "Informatics Engineering Student Association (HiMTI)",
    period: "2024 – 2025",
    description:
      "Contributed to member growth through recruitment, training, and performance evaluation. Collaborated with fellow board members to deliver work programs while fostering strong communication and teamwork.",
    image: "/assets/experience/himti.jpg",
    imageAlt: "HiMTI logo",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-white px-4 py-20 transition-colors duration-200 dark:bg-[#0C1832] sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Subtle decorative curve accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 h-80 w-80 rounded-full bg-[#DCE8FF]/40 blur-3xl dark:bg-[#285BC7]/15"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left editorial intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <SectionBadge>Experience</SectionBadge>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-4xl">
              My{" "}
              <span className="text-[#285BC7] dark:text-[#6CA2FF]">
                Experience
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
              My involvement in student organizations and team collaboration
              throughout my studies at the Faculty of Computer Science.
            </p>
          </Reveal>

          {/* Right clean vertical timeline */}
          <div className="lg:col-span-8">
            <div className="relative pl-8 sm:pl-10">
              {/* Vertical blue timeline rail */}
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-[11px] top-3 w-0.5 bg-gradient-to-b from-[#285BC7] via-[#7AA5F8] to-[#DCE7FA] dark:from-[#5B92FF] dark:via-[#3B6AC9] dark:to-[#1E335C]"
              />

              <div className="space-y-8">
                {experiences.map((item, index) => (
                  <Reveal key={item.organization} delay={index * 0.1}>
                    <div className="relative">
                      {/* Clean circular timeline node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF4FF] ring-4 ring-white dark:bg-[#182E5C] dark:ring-[#0C1832] sm:-left-10"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-[#285BC7] dark:bg-[#5B92FF]" />
                      </span>

                      <article className="card-soft card-soft-hover rounded-[1.5rem] p-6 sm:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF4FF] px-3.5 py-1 text-xs font-bold text-[#285BC7] dark:bg-[#162A52] dark:text-[#82B1FF]">
                            <CalendarRange size={13} />
                            {item.period}
                          </span>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E9F5] bg-[#F8FAFF] px-3 py-1 text-xs font-semibold text-[#142B59] dark:border-[#243B6B] dark:bg-[#162A52]/70 dark:text-[#C7DCFF]">
                            <BriefcaseBusiness
                              size={13}
                              className="text-[#285BC7] dark:text-[#6CA2FF]"
                            />
                            {item.badge}
                          </span>
                        </div>

                        <div className="mt-5 flex items-start gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E2E9F5] bg-[#F8FAFF] p-1.5 dark:border-[#243B6B] dark:bg-white/95">
                            <Image
                              src={item.image}
                              alt={item.imageAlt}
                              width={56}
                              height={56}
                              className="h-full w-full rounded-xl object-contain"
                            />
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-lg font-bold text-[#142B59] dark:text-[#F1F5FF] sm:text-xl">
                              {item.position}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-[#285BC7] dark:text-[#7AA8FF] sm:text-base">
                              {item.organization}
                            </p>
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-[#64718A] dark:text-[#9FB0CF] sm:text-base">
                          {item.description}
                        </p>
                      </article>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
