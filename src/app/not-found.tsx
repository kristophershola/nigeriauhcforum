"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SVG_SHAPES } from "@/lib/shapes";
import { ROTATE_10S, SPRING_SNAPPY } from "@/lib/motion";

export default function NotFound() {
  return (
    <section className="w-full min-h-[78vh] bg-uhc-canvas pt-[150px] pb-24 px-6 flex flex-col items-center justify-center text-center">
      {/* Giant 4 [spinning flower] 4 */}
      <div className="flex items-center justify-center gap-4 sm:gap-8 mb-8">
        <span
          className="text-[110px] sm:text-[160px] md:text-[200px] leading-none font-medium text-uhc-deep-indigo"
          style={{ fontFamily: "var(--font-recoleta-medium)" }}
        >
          4
        </span>
        <motion.div
          animate={{ rotate: 360 }}
          transition={ROTATE_10S}
          className="w-[88px] h-[88px] sm:w-[130px] sm:h-[130px] md:w-[156px] md:h-[156px] text-uhc-amber [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: SVG_SHAPES.flowerFourPetal }}
        />
        <span
          className="text-[110px] sm:text-[160px] md:text-[200px] leading-none font-medium text-uhc-deep-indigo"
          style={{ fontFamily: "var(--font-recoleta-medium)" }}
        >
          4
        </span>
      </div>

      <motion.h3
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING_SNAPPY, delay: 0.2 }}
        className="type-h3 text-uhc-charcoal mb-3"
      >
        This Page Isn’t Here.
      </motion.h3>
      <p className="type-body text-uhc-slate max-w-[420px] mb-8">
        The link may have changed, or the address may be incorrect.
      </p>

      <Link
        href="/"
        className="type-recoleta-label text-[17px] text-uhc-deep-indigo dotted-underline hover:text-uhc-teal transition-colors"
      >
        Back To Homepage
      </Link>
    </section>
  );
}
