"use client";

import React from "react";
import { motion } from "motion/react";
import { SPRING_BOUNCY, VIEWPORT_ONCE } from "@/lib/motion";

interface EyebrowTagProps {
  label: string;
  variant?: "teal" | "sunburst" | "mint" | "indigo";
  className?: string;
  animate?: boolean;
}

const VARIANT_STYLES: Record<
  NonNullable<EyebrowTagProps["variant"]>,
  { bg: string; text: string }
> = {
  teal: { bg: "var(--uhc-teal)", text: "var(--uhc-canvas)" },
  sunburst: { bg: "var(--uhc-sunburst)", text: "var(--uhc-charcoal)" },
  mint: { bg: "var(--uhc-mint)", text: "var(--uhc-deep-teal)" },
  indigo: { bg: "var(--uhc-deep-indigo)", text: "var(--uhc-canvas)" },
};

export function EyebrowTag({
  label,
  variant = "teal",
  className = "",
  animate = true,
}: EyebrowTagProps) {
  const { bg, text } = VARIANT_STYLES[variant];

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
