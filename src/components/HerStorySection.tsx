"use client";

import React from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { SvgMaskImage } from "@/components/SvgMaskImage";
import { SPRING_SNAPPY, SPRING_SLOW, VIEWPORT_ONCE } from "@/lib/motion";

export function HerStorySection() {
  return (
    <section className="w-full bg-uhc-canvas py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-10">
          <EyebrowTag label="HER STORY" variant="mint" />
        </div>

        {/* Desktop editorial overlapping layout matching reference screenshot */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Overlapping quote + Maya portrait */}
          <div className="lg:col-span-8 relative">
            {/* Overlapping Deep Indigo Quote */}
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-deep-indigo editorial-indent text-[32px] md:text-[44px] lg:text-[48px] leading-[1.08] max-w-[650px] relative z-10 mb-6 lg:mb-[-72px]"
            >
              <span className="bg-uhc-canvas box-decoration-clone pr-2 py-0.5">
                “I Stopped Waiting Until I Felt Ready. I Started Making
                Decisions.”
              </span>
            </motion.h2>

            {/* Portrait in speech-bubble cutout mask */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SLOW, delay: 0.1 }}
              className="w-full max-w-[466px] mx-auto lg:ml-[180px]"
            >
              <SvgMaskImage
                mask="mayaBubble"
                src="/images/rFzMzCfyuBIKfs6bEHNzUglIrk.png"
                alt="Maya smiling outdoors in a light blue knit sweater"
                className="w-full h-auto"
              />
            </motion.div>
          </div>

          {/* Right column: caption + outcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ ...SPRING_SNAPPY, delay: 0.2 }}
            className="lg:col-span-4 flex flex-col gap-6 lg:pt-20"
          >
            <p className="text-[12px] md:text-[13px] font-medium uppercase tracking-[0.04em] leading-[1.45] text-uhc-slate max-w-[280px]">
              AFTER JOINING OUR LEADERSHIP PROGRAM, MAYA FOUND THE SUPPORT AND
              DIRECTION SHE NEEDED TO TAKE HER NEXT CAREER STEP.
            </p>
            <h4 className="type-h4 text-uhc-charcoal editorial-indent text-[24px] md:text-[28px] leading-[1.15] max-w-[300px]">
              Today, she leads a small product team and is building a project of
              her own.
            </h4>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
