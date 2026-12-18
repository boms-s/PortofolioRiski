"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";
import { TechLogo } from "../ui/TechIcons";

type SkillCategory = "Frontend" | "Database" | "Tools";

type Skill = {
  name: string;
  category: SkillCategory;
};

const skills: Skill[] = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "MySQL", category: "Database" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Figma", category: "Tools" },
];

const categories = ["All", "Frontend", "Database", "Tools"] as const;

export default function Skills() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    filter === "All"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden bg-white px-4 py-20 transition-colors duration-200 dark:bg-[#0C1832] sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Subtle decorative dot pattern */}
      <div
        aria-hidden="true"
        className="dot-pattern pointer-events-none absolute right-6 top-10 hidden h-28 w-28 opacity-55 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#DCE8FF]/40 blur-3xl dark:bg-[#285BC7]/15"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Title, description & category filter */}
          <Reveal className="lg:col-span-4">
            <SectionBadge>My Skills</SectionBadge>
            <h2
              id="skills-heading"
              className="mt-5 text-3xl font-extrabold tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-4xl"
            >
              Skills
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
              Berikut adalah teknologi, perangkat, dan framework yang saya
              gunakan untuk membangun aplikasi web modern serta terus
              meningkatkan keterampilan pengembangan frontend saya.
            </p>

            <div
              className="mt-7 flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by category"
            >
              {categories.map((category) => {
                const isActive = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={isActive}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#285BC7]/40 ${
                      isActive
                        ? "bg-[#142B59] text-white shadow-[0_8px_18px_-8px_rgba(20,43,89,0.55)] dark:bg-[#285BC7] dark:shadow-[0_8px_18px_-8px_rgba(40,91,199,0.65)]"
                        : "border border-[#E2E9F5] bg-[#F8FAFF] text-[#64718A] hover:border-[#BFD2F5] hover:bg-[#EEF4FF] hover:text-[#142B59] dark:border-[#1E335C] dark:bg-[#101F3F] dark:text-[#9FB0CF] dark:hover:border-[#4978D6] dark:hover:bg-[#162A52] dark:hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right column: Bento Technology Grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((skill, index) => (
                <motion.article
                  key={skill.name}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: prefersReducedMotion ? 0 : index * 0.03,
                  }}
                  tabIndex={0}
                  aria-label={`${skill.name} — ${skill.category}`}
                  className="card-soft card-soft-hover group flex flex-col items-center justify-center rounded-2xl px-4 py-6 text-center focus:outline-none focus:ring-2 focus:ring-[#285BC7]/40"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F8FF] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#EBF2FF] dark:bg-[#162A52] dark:group-hover:bg-[#1E386B]">
                    <TechLogo name={skill.name} />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#17233F] dark:text-[#F1F5FF]">
                    {skill.name}
                  </h3>
                  <span className="mt-1.5 rounded-full bg-[#F4F7FE] px-2.5 py-0.5 text-[11px] font-medium text-[#64718A] dark:bg-[#162A52] dark:text-[#9FB0CF]">
                    {skill.category}
                  </span>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
