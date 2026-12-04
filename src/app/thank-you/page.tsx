"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { ProgramTicker } from "@/components/ProgramTicker";
import { FaqSection } from "@/components/FaqSection";
import { SVG_SHAPES } from "@/lib/shapes";
import { SPRING_SNAPPY, SPRING_BOUNCY } from "@/lib/motion";

export default function ThankYouPage() {
  return (
    <div className="w-full overflow-x-clip">
      <section className="w-full bg-uhc-canvas pt-[150px] md:pt-[180px] pb-0 flex flex-col items-center">
        <div className="max-w-[900px] mx-auto px-6 flex flex-col items-center text-center pb-24 md:pb-32">
          <div className="mb-8">
            <EyebrowTag label="MESSAGE RECEIVED" variant="amber" />
          </div>

          {/* Mint scalloped badge with Deep Indigo H1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={SPRING_BOUNCY}
            className="relative inline-flex items-center justify-center px-12 sm:px-20 py-10 sm:py-14 mb-6"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 text-uhc-mint [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
              dangerouslySetInnerHTML={{ __html: SVG_SHAPES.thankYouScallop }}
            />
            <h1 className="type-h1 text-uhc-deep-indigo relative z-10 text-[52px] sm:text-[72px] md:text-[84px] leading-none">
              Thank You.
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.25 }}
            className="type-recoleta-quote-sm text-uhc-slate text-[18px] mb-8"
          >
            Your Message Has Been Received.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...SPRING_SNAPPY, delay: 0.4 }}
          >
            <Link
              href="/events"
              className="type-eyebrow text-[13px] tracking-[0.06em] text-uhc-deep-indigo dotted-underline hover:text-uhc-teal transition-colors"
            >
              VIEW UPCOMING EVENTS
            </Link>
          </motion.div>
        </div>

        <ProgramTicker />
      </section>

      <FaqSection />
    </div>
  );
}
