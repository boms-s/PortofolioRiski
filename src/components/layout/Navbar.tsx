"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ThemeToggle } from "../ui/ThemeToggle";

const navItems = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Certificates", href: "#certificates", id: "certificates" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#E2E9F5]/90 bg-[#F8FAFF]/90 shadow-[0_6px_24px_-12px_rgba(20,43,89,0.12)] backdrop-blur-md dark:border-[#1E335C]/90 dark:bg-[#081124]/90 dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.6)]"
          : "border-b border-transparent bg-[#F8FAFF]/75 backdrop-blur-sm dark:bg-[#081124]/80"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr]"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 justify-self-start text-sm font-extrabold tracking-tight text-[#142B59] transition-colors hover:text-[#285BC7] focus:outline-none dark:text-[#F1F5FF] dark:hover:text-[#6CA2FF] sm:text-base"
        >
          Muhamad Riski Purwanto
        </a>

        <div className="hidden items-center justify-self-center gap-1 lg:flex xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3 ${
                  isActive
                    ? "font-semibold text-[#285BC7] dark:text-[#6CA2FF]"
                    : "text-[#64718A] hover:text-[#142B59] dark:text-[#9FB0CF] dark:hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion
                        ? undefined
                        : "navbar-active-indicator"
                    }
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[#285BC7] dark:bg-[#5B92FF] xl:inset-x-3"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center justify-self-end lg:flex">
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E9F5] bg-white text-[#142B59] shadow-xs transition hover:border-[#BFD2F5] hover:bg-[#EEF4FF] dark:border-[#243B6B] dark:bg-[#101F3F] dark:text-[#F1F5FF] dark:hover:border-[#5B92FF] dark:hover:bg-[#182E5C]"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t border-[#E2E9F5] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-md dark:border-[#1E335C] dark:bg-[#0C1832]/95 lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#EEF4FF] font-semibold text-[#285BC7] dark:bg-[#162A52] dark:text-[#7AA8FF]"
                        : "text-[#64718A] hover:bg-[#F8FAFF] hover:text-[#142B59] dark:text-[#9FB0CF] dark:hover:bg-[#13244A] dark:hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#285BC7] dark:bg-[#5B92FF]" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
