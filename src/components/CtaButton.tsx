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
        <div className="bg-[#FFF64A] text-[#1D1707] px-7 flex items-center justify-center type-recoleta-label text-[17px] font-medium tracking-[0.01em] transition-colors duration-200 group-hover:bg-[#fffa78]">
          {label}
        </div>
        <div className="bg-[#C69FF4] w-[54px] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#d2b3f7]">
          <motion.span
            variants={{
              hover: { rotate: 90, scale: 1.08 },
            }}
            transition={SPRING_SNAPPY}
            className="w-[26px] h-[26px] text-[#1D1707] block [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.starburst }}
          />
        </div>
      </motion.div>
    </Link>
  );
}
