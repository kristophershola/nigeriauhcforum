"use client";

import React from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";

const PARTNERS = [
  { src: "/images/MfufAtaCYsxuDEW2N8AU5CktwdA.png", alt: "UN Women logo" },
  { src: "/images/eEDqu4Gv8boyW0yZhmyXQbGpM.png", alt: "Girls Who Code logo" },
  { src: "/images/V0PERIFk0IA1s99sCTEEq46MYA.png", alt: "Women in Tech logo" },
  {
    src: "/images/IboXkkbvfJCb1boypbY2oOOfUE.png",
    alt: "Women's World Banking logo",
  },
  {
    src: "/images/AvEvYH7jwvxjelHYL0Jtl42XIA.png",
    alt: "Women for Women International logo",
  },
];

export function PartnersSection() {
  return (
    <section
      id="our-partners"
      className="w-full bg-uhc-canvas pt-4 pb-8 px-4 md:px-8"
    >
      <div className="max-w-[1360px] mx-auto bg-uhc-white rounded-[36px] md:rounded-[48px] px-6 md:px-14 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-16">
            <EyebrowTag label="OUR PARTNERS" variant="amber" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent max-w-[540px]"
            >
              Trusted By Organizations That Invest In Women.
            </motion.h2>
          </div>

          {/* 5 Monochrome Partner Logos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-10 items-center justify-items-center pt-4">
            {PARTNERS.map((p, idx) => (
              <motion.div
                key={p.alt}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_SNAPPY, delay: idx * 0.06 }}
                className="flex items-center justify-center h-[52px] w-full max-w-[180px] opacity-85 hover:opacity-100 transition-opacity"
              >
                <img
                  src={p.src}
                  alt={p.alt}
                  className="max-h-[44px] max-w-full w-auto object-contain grayscale contrast-125"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
