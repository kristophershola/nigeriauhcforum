"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SVG_SHAPES } from "@/lib/shapes";
import { SPRING_SNAPPY } from "@/lib/motion";

interface CtaButtonProps {
  label: string;
  href?: string;
  className?: string;
}

export function CtaButton({
  label,
  href = "/programs",
  className = "",
}: CtaButtonProps) {
  return (
    <Link href={href} className={`inline-block group ${className}`}>
      <motion.div
        whileHover="hover"
        whileTap={{ scale: 0.98 }}
        transition={SPRING_SNAPPY}
        className="inline-flex items-stretch h-[54px] overflow-hidden cursor-pointer select-none"
      >
        <div className="bg-uhc-sunburst text-uhc-charcoal px-7 flex items-center justify-center type-recoleta-label text-[17px] font-medium tracking-[0.01em] transition-colors duration-200 group-hover:bg-uhc-buttercream">
          {label}
        </div>
        <div className="bg-uhc-periwinkle w-[54px] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-uhc-sky-wash">
          <motion.span
            variants={{
              hover: { rotate: 90, scale: 1.08 },
            }}
            transition={SPRING_SNAPPY}
            className="w-[26px] h-[26px] text-uhc-deep-indigo block [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.starburst }}
          />
        </div>
      </motion.div>
    </Link>
  );
}
