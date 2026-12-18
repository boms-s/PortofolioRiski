"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionBadge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-[#DCE6F9] bg-[#EEF4FF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#285BC7] dark:border-[#243B6B] dark:bg-[#13244A] dark:text-[#8FB7FF] ${className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#285BC7] dark:bg-[#5B92FF]"
        aria-hidden="true"
      />
      {children}
    </span>
  );
}
