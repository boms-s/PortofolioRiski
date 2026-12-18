"use client";

import Image from "next/image";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { Reveal, SectionBadge } from "../ui/MotionPrimitives";

const educationMeta = [
  {
    icon: MapPin,
    label: "Jakarta, Indonesia",
  },
  {
    icon: Calendar,
    label: "2023 – Sekarang",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#F8FAFF] px-4 py-20 transition-colors duration-200 dark:bg-[#081124] sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial intro */}
          <Reveal className="lg:col-span-4">
            <SectionBadge>Education</SectionBadge>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#17233F] dark:text-[#F1F5FF] sm:text-4xl">
              My{" "}
              <span className="text-[#285BC7] dark:text-[#6CA2FF]">
                Education
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
              Latar belakang pendidikan akademik yang membentuk dasar saya dalam
              rekayasa perangkat lunak dan pengembangan web modern.
            </p>
          </Reveal>

          {/* Right elevated education card */}
          <Reveal delay={0.1} className="lg:col-span-8">
            <article className="card-soft card-soft-hover relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8">
              {/* Subtle top accent bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#142B59] via-[#285BC7] to-[#7AA5F8] dark:from-[#285BC7] dark:via-[#5B92FF] dark:to-[#9BC0FF]"
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#E2E9F5] bg-[#F8FAFF] p-2.5 shadow-xs dark:border-[#243B6B] dark:bg-white/95">
                    <Image
                      src="/assets/education/mercu.png"
                      alt="Universitas Mercu Buana"
                      width={64}
                      height={64}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#142B59] dark:text-[#F1F5FF] sm:text-2xl">
                      S1 Teknik Informatika
                    </h3>
                    <p className="mt-1 text-base font-medium text-[#285BC7] dark:text-[#7AA8FF]">
                      Universitas Mercu Buana
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#DCE7FA] bg-[#EEF4FF] px-3.5 py-1.5 text-xs font-semibold text-[#142B59] dark:border-[#243B6B] dark:bg-[#162A52] dark:text-[#A9C7FF]">
                  <GraduationCap
                    size={14}
                    className="text-[#285BC7] dark:text-[#6CA2FF]"
                  />
                  Universitas
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {educationMeta.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E9F5] bg-[#F8FAFF] px-3.5 py-1.5 text-xs font-medium text-[#17233F] dark:border-[#243B6B] dark:bg-[#162A52]/70 dark:text-[#D9E6FF]"
                  >
                    <Icon
                      size={14}
                      className="text-[#285BC7] dark:text-[#6CA2FF]"
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#64718A] dark:text-[#9FB0CF]">
                Saat ini sedang menempuh pendidikan S1 Teknik Informatika di
                Universitas Mercu Buana dengan fokus pada pengembangan web,
                rekayasa perangkat lunak, basis data, dan UI/UX. Aktif
                mengembangkan kemampuan melalui proyek akademik maupun proyek
                pribadi untuk menciptakan aplikasi web yang responsif dan mudah
                digunakan.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
