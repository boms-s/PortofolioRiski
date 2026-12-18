"use client";

import Image from "next/image";
import { Code2, Layers, MapPin, MonitorSmartphone } from "lucide-react";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";

const highlights = [
  {
    title: "Frontend Development",
    description: "Membangun antarmuka web yang responsif dan modern.",
    icon: Code2,
  },
  {
    title: "Responsive Design",
    description:
      "Membuat website yang nyaman digunakan di berbagai ukuran layar.",
    icon: MonitorSmartphone,
  },
  {
    title: "UI/UX",
    description: "Memperhatikan struktur, tampilan, dan pengalaman pengguna.",
    icon: Layers,
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-4 py-20 transition-colors duration-200 dark:bg-[#0C1832] sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Minimalist decorative geometric corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-10 hidden items-center gap-1 lg:flex"
      >
        <span className="h-3 w-3 rounded-xs bg-[#285BC7]/75 dark:bg-[#5B92FF]/80" />
        <span className="mt-4 h-3 w-3 rounded-xs bg-[#C8DAFA] dark:bg-[#243B6B]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Real profile photo in modern rounded blue-backed frame */}
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto max-w-[340px] lg:max-w-none">
              {/* Royal blue rounded backdrop accent */}
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rotate-[-2.5deg] rounded-[2rem] bg-gradient-to-br from-[#285BC7]/18 via-[#6694F0]/14 to-[#142B59]/10 dark:from-[#285BC7]/35 dark:via-[#5B92FF]/20 dark:to-[#101F3F]/40"
              />
              <div
                aria-hidden="true"
                className="dot-pattern absolute -bottom-5 -right-5 h-20 w-20 opacity-60"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-[#DCE6F9] bg-[#EEF4FF] shadow-[0_20px_48px_-20px_rgba(20,43,89,0.22)] dark:border-[#243B6B] dark:bg-[#101F3F] dark:shadow-[0_20px_48px_-20px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[4/4.6] w-full">
                  <Image
                    src="/images/profile.jpg"
                    alt="Foto profil Muhamad Riski Purwanto"
                    fill
                    sizes="(max-width: 1024px) 340px, 32vw"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
              </div>

              {/* Floating real location pill */}
              <div className="absolute -bottom-3 left-4 flex items-center gap-2 rounded-2xl border border-[#E2E9F5] bg-white px-4 py-2.5 shadow-[0_12px_28px_-10px_rgba(20,43,89,0.2)] dark:border-[#243B6B] dark:bg-[#101F3F] dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.65)]">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF4FF] text-[#285BC7] dark:bg-[#182E5C] dark:text-[#6CA2FF]">
                  <MapPin size={14} />
                </span>
                <div className="leading-tight">
                  <p className="text-[11px] font-medium text-[#64718A] dark:text-[#9FB0CF]">
                    Based in
                  </p>
                  <p className="text-xs font-bold text-[#142B59] dark:text-[#F1F5FF]">
                    Jakarta, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Center: Editorial About Me copy */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <SectionBadge>About Me</SectionBadge>

            <h2 className="mt-5 text-3xl font-extrabold leading-[1.18] tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-[2.1rem]">
              Saya adalah mahasiswa yang tertarik membangun{" "}
              <span className="text-[#285BC7] dark:text-[#6CA2FF]">
                pengalaman web yang modern.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
              Saya adalah mahasiswa yang memiliki ketertarikan di bidang
              Frontend Development dan pengembangan website modern. Saya
              menikmati proses mengubah ide dan desain menjadi tampilan web yang
              responsif, interaktif, dan mudah digunakan.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
              Saya terus mengembangkan kemampuan melalui berbagai project
              menggunakan HTML, CSS, JavaScript, React, dan Next.js. Selain
              pengembangan frontend, saya juga memiliki pengalaman menggunakan
              Figma untuk merancang dan mengembangkan antarmuka pengguna.
            </p>
          </Reveal>

          {/* Right: Elegant information card with focus highlights */}
          <Reveal delay={0.16} className="lg:col-span-4">
            <div className="rounded-[1.75rem] border border-[#DCE7FA] bg-[#F2F6FF] p-6 shadow-[0_12px_32px_-16px_rgba(20,43,89,0.12)] dark:border-[#1E335C] dark:bg-[#101F3F]/85 dark:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.65)] sm:p-7">
              <div className="space-y-5">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl bg-white/85 p-4 shadow-[0_2px_10px_-4px_rgba(20,43,89,0.06)] transition-all duration-200 hover:bg-white hover:shadow-[0_10px_24px_-12px_rgba(40,91,199,0.16)] dark:border dark:border-[#1E335C]/80 dark:bg-[#162A52]/75 dark:hover:border-[#3A64B8] dark:hover:bg-[#162A52]"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F0FF] text-[#285BC7] dark:bg-[#203B72] dark:text-[#82B1FF]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#142B59] dark:text-[#F1F5FF]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
