import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "../ui/TechIcons";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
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

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0E1F42] px-4 py-10 text-white transition-colors duration-200 dark:bg-[#060E1F] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <a
            href="#home"
            className="inline-block text-base font-extrabold tracking-tight text-white transition-colors hover:text-[#94BCFF]"
          >
            Muhamad Riski Purwanto
          </a>
          <p className="mt-2 text-sm font-medium text-[#94BCFF]">
            Frontend Developer
          </p>
          <p className="mt-3 text-xs text-[#9BB2DB]">
            © 2026 Muhamad Riski Purwanto. All rights reserved. · Built with
            Next.js &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#B8C9E8] transition hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#B8C9E8] transition hover:border-[#6DA0FF] hover:bg-[#285BC7] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
