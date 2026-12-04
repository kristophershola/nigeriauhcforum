"use client";

import React from "react";
import { motion } from "motion/react";
import { SPRING_BOUNCY, VIEWPORT_ONCE } from "@/lib/motion";

interface EyebrowTagProps {
  label: string;
  variant?: "amber" | "mint";
  className?: string;
  animate?: boolean;
}

export function EyebrowTag({
  label,
  variant = "amber",
  className = "",
  animate = true,
}: EyebrowTagProps) {
  const bg = variant === "mint" ? "var(--uhc-mint)" : "var(--uhc-amber)";
  const text =
    variant === "mint" ? "var(--uhc-deep-teal)" : "var(--uhc-charcoal)";

  const content = (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <div
        className="type-eyebrow px-4 py-2.5 rounded-[4px] leading-none whitespace-nowrap"
        style={{ backgroundColor: bg, color: text }}
      >
        {label}
      </div>
      {/* Exact bottom-left speech-bubble pointer notch */}
      <svg
        width="14"
        height="9"
        viewBox="0 0 14 9"
        fill="none"
        className="-mt-[1px]"
        aria-hidden="true"
      >
        <path d="M0 0H14L0 9V0Z" fill={bg} />
      </svg>
    </div>
  );

  if (!animate) return content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={SPRING_BOUNCY}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
}
