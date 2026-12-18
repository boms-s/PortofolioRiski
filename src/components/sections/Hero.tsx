"use client";

import dynamic from "next/dynamic";
import { ArrowRight, Download, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionBadge } from "../ui/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "../ui/TechIcons";

const InteractiveNetworkGlobe = dynamic(
  () => import("../ui/InteractiveNetworkGlobe"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="mx-auto aspect-square w-full max-w-[340px] rounded-full sm:max-w-[430px] lg:max-w-[490px]"
      />
    ),
  }
);

const heroSocials = [
  {
    label: "GitHub",
    href: "https://github.com/boms-s",
    icon: GitHubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhamad-riski-purwanto-99b929403/",
    icon: LinkedInIcon,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:riskibkw@gmail.com",
    icon: Mail,
    external: false,
  },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.6,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8FAFF] px-4 pb-20 pt-10 transition-colors duration-200 dark:bg-[#081124] sm:px-6 lg:px-8 lg:pb-28 lg:pt-16"
    >
      {/* Subtle architectural curved accent & background shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] -translate-y-24 translate-x-28 rounded-full bg-[#DCE8FF]/45 blur-3xl dark:bg-[#285BC7]/18"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 640 480"
        fill="none"
        className="pointer-events-none absolute -top-10 right-[12%] hidden h-[440px] w-[540px] text-[#CBD9F5] dark:text-[#1E335C] lg:block"
      >
        <path
          d="M40 440C120 190 310 50 610 30"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial copy & CTAs */}
        <div className="lg:col-span-6">
          <motion.div {...fadeUp(0)}>
            <SectionBadge className="uppercase tracking-[0.14em]">
              HAI, SELAMAT DATANG DI PORTOFOLIO SAYA
            </SectionBadge>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-5xl xl:text-[3.5rem]"
          >
            Muhamad{" "}
            <span className="relative inline-block text-[#285BC7] dark:text-[#6CA2FF]">
              Riski Purwanto
              <svg
                aria-hidden="true"
                viewBox="0 0 280 14"
                fill="none"
                className="absolute -bottom-2 left-0 w-full text-[#285BC7]/45 dark:text-[#5B92FF]/55"
              >
                <path
                  d="M3 10.5C68 3.2 195 2.5 277 9.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.14)}
            className="mt-6 text-xl font-bold tracking-tight text-[#142B59] dark:text-[#CBD9F5] sm:text-2xl"
          >
            Frontend Developer
          </motion.p>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-4 max-w-xl text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF] sm:text-lg"
          >
            Saya tertarik membangun website yang modern, responsif, dan mudah
            digunakan. Saya terus mengembangkan kemampuan frontend melalui
            berbagai project menggunakan teknologi web modern.
          </motion.p>

          <motion.div
            {...fadeUp(0.26)}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#142B59] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(20,43,89,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#285BC7] focus:outline-none focus:ring-2 focus:ring-[#285BC7]/40 focus:ring-offset-2 dark:bg-[#285BC7] dark:shadow-[0_12px_28px_-10px_rgba(40,91,199,0.65)] dark:hover:bg-[#386EE0] dark:focus:ring-offset-[#081124]"
            >
              <span>Lihat Project</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="/cv/CV_Muhamad_Riski_Purwanto.pdf"
              download="CV_Muhamad_Riski_Purwanto.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4E0F4] bg-white px-6 py-3.5 text-sm font-semibold text-[#142B59] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#285BC7]/50 hover:bg-[#EEF4FF] focus:outline-none focus:ring-2 focus:ring-[#285BC7]/30 focus:ring-offset-2 dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#162A52] dark:focus:ring-offset-[#081124]"
            >
              <Download
                size={16}
                className="text-[#285BC7] dark:text-[#6CA2FF]"
              />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Social links (only real links from existing portfolio) */}
          <motion.div
            {...fadeUp(0.32)}
            className="mt-8 flex items-center gap-3"
          >
            {heroSocials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E9F5] bg-white text-[#142B59] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#285BC7] hover:bg-[#EEF4FF] hover:text-[#285BC7] dark:border-[#1E335C] dark:bg-[#101F3F] dark:text-[#C7D8F8] dark:hover:border-[#5B92FF] dark:hover:bg-[#162A52] dark:hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Right: Interactive 3D Network Globe with transparent background */}
        <motion.div
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                transition: {
                  duration: 0.75,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                },
              })}
          className="relative flex items-center justify-center py-2 lg:col-span-6 lg:py-0"
        >
          <div
            aria-hidden="true"
            className="dot-pattern pointer-events-none absolute right-2 top-2 hidden h-24 w-24 opacity-50 sm:block"
          />
          <InteractiveNetworkGlobe />
        </motion.div>
      </div>
    </section>
  );
}
