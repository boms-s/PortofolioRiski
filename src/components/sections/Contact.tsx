"use client";

import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Reveal } from "../ui/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "../ui/TechIcons";

const contacts = [
  {
    label: "Email",
    value: "riskibkw@gmail.com",
    href: "mailto:riskibkw@gmail.com",
    external: false,
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "boms-s",
    href: "https://github.com/boms-s",
    external: true,
    icon: GitHubIcon,
  },
  {
    label: "LinkedIn",
    value: "M Riski Purwanto",
    href: "https://www.linkedin.com/in/muhamad-riski-purwanto-99b929403/",
    external: true,
    icon: LinkedInIcon,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#142B59] px-4 py-20 text-white transition-colors duration-200 dark:border-t dark:border-[#1E335C] dark:bg-[#0B1936] sm:px-6 lg:px-8 lg:py-24"
    >
      {/* Subtle architectural navy/royal accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#285BC7]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#3A72E8]/20 blur-3xl"
      />

      {/* Minimalist curved paper-plane line accent echoing reference */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 120"
        fill="none"
        className="pointer-events-none absolute bottom-4 right-8 hidden h-28 w-80 text-white/20 lg:block"
      >
        <path
          d="M10 105C85 95 160 88 235 44"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="5 5"
        />
        <path
          d="M250 34L296 18L276 58L265 44L250 34Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M296 18L265 44"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left column: CTA & heading */}
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#A8C6FF]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#6DA0FF]"
                aria-hidden="true"
              />
              Contact
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Get In Touch
            </h2>

            <p className="mt-3 text-lg font-semibold text-[#94BCFF]">
              Let&apos;s work together.
            </p>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#CBD8F0]">
              Have a question, an internship opportunity, or just want to
              connect? Feel free to reach out.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:riskibkw@gmail.com"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#285BC7] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(40,91,199,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#346CE0] focus:outline-none focus:ring-2 focus:ring-[#94BCFF]/50 focus:ring-offset-2 focus:ring-offset-[#142B59]"
              >
                <span>Send a Message</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </Reveal>

          {/* Right column: Real contact links */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="mx-auto max-w-md space-y-3.5 lg:ml-auto lg:mr-0">
              {contacts.map((contact) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#78A6FF]/50 hover:bg-white/[0.11]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#285BC7]/40 text-[#B4CFFF] transition-colors group-hover:bg-[#285BC7] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#9BB2DB]">
                          {contact.label}
                        </p>
                        <p className="truncate text-sm font-semibold text-white sm:text-base">
                          {contact.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#9BB2DB] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
