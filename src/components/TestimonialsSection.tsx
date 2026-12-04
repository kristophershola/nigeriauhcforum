"use client";

import React, { useState, useId } from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { SPRING_CAROUSEL, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";

interface TestimonialSlide {
  name: string;
  quote: string;
  image: string;
  bg: string;
  textColor: string;
}

const SLIDES: TestimonialSlide[] = [
  {
    name: "ELIZABETH",
    quote:
      "“The program gave me practical tools, but the biggest change was how I started seeing myself.”",
    image: "/images/7mFCieXKUkjwFrOzQr10blzblc.png",
    bg: "var(--uhc-sunburst)",
    textColor: "var(--uhc-charcoal)",
  },
  {
    name: "ELIZABETH",
    quote:
      "“The program gave me practical tools, but the biggest change was how I started seeing myself.”",
    image: "/images/qbK2f1NyWDhV0Aebb0yLc3QWc.png",
    bg: "var(--uhc-mint)",
    textColor: "var(--uhc-charcoal)",
  },
  {
    name: "ELIZABETH",
    quote:
      "“The program gave me practical tools, but the biggest change was how I started seeing myself.”",
    image: "/images/WaoouEd0NCwuJIMF4aGb8SP9kA.jpg",
    bg: "var(--uhc-periwinkle)",
    textColor: "var(--uhc-charcoal)",
  },
  {
    name: "ELIZABETH",
    quote:
      "“The program gave me practical tools, but the biggest change was how I started seeing myself.”",
    image: "/images/A8TWxz9565zHUQEDRPpngiuwTg.png",
    bg: "var(--uhc-sky-wash)",
    textColor: "var(--uhc-charcoal)",
  },
];

function QuoteMaskImage({ src, alt }: { src: string; alt: string }) {
  const uid = useId().replace(/:/g, "");
  const clipId = `quote-mask-${uid}`;
  return (
    <svg
      viewBox="0 0 220 310"
      className="w-full h-full block"
      role="img"
      aria-label={alt}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M 0 0 H 220 V 192 L 154 310 H 68 L 122 192 H 0 Z" />
        </clipPath>
      </defs>
      <image
        href={src}
        x={0}
        y={0}
        width={220}
        height={310}
        preserveAspectRatio="xMidYMid slice"
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActive((i) => (i + 1) % SLIDES.length);

  const orderedIndices = [
    (active - 1 + SLIDES.length) % SLIDES.length,
    active,
    (active + 1) % SLIDES.length,
  ];

  return (
    <section className="w-full bg-uhc-deep-indigo text-uhc-canvas py-24 md:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 mb-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <EyebrowTag label="Testomionals" variant="sunburst" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_SNAPPY}
            className="type-h2 text-uhc-sky-wash editorial-indent max-w-[540px]"
          >
            What Women Say About Our Programs.
          </motion.h2>
        </div>
      </div>

      {/* Horizontal 3-card peek carousel matching reference */}
      <div className="relative w-full">
        <div className="max-w-[1440px] mx-auto px-4 md:px-0">
          <div className="flex items-stretch justify-center gap-4 md:gap-5">
            {orderedIndices.map((slideIdx, pos) => {
              const slide = SLIDES[slideIdx];
              const isCenter = pos === 1;
              return (
                <motion.div
                  key={`${slideIdx}-${pos}`}
                  layout
                  transition={SPRING_CAROUSEL}
                  onClick={() => !isCenter && setActive(slideIdx)}
                  className={`shrink-0 transition-opacity ${
                    isCenter
                      ? "w-full max-w-[660px] opacity-100"
                      : "hidden lg:flex w-[540px] opacity-95 cursor-pointer"
                  }`}
                  style={{ backgroundColor: slide.bg, color: slide.textColor }}
                >
                  <div className="w-full p-7 md:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch min-h-[340px] md:min-h-[360px]">
                    <div className="sm:col-span-7 flex flex-col justify-between gap-8">
                      <span className="type-eyebrow text-[13px] tracking-[0.04em]">
                        {slide.name}
                      </span>
                      <h4 className="type-h4 text-[24px] md:text-[28px] leading-[1.15]">
                        {slide.quote}
                      </h4>
                    </div>
                    <div className="sm:col-span-5 flex items-center justify-end">
                      <div className="w-[180px] sm:w-full max-w-[215px] aspect-[220/310]">
                        <QuoteMaskImage
                          src={slide.image}
                          alt={`${slide.name} portrait`}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Chunky Arrow Controls styled with UHC tokens */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-[46px] h-[34px] flex items-center justify-center cursor-pointer text-uhc-buttercream hover:text-uhc-sunburst transition-all hover:scale-105 active:scale-95"
          >
            <svg
              viewBox="0 0 46 34"
              fill="currentColor"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path d="M17 0L0 17L17 34H28L18 24H46V10H18L28 0H17Z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="w-[46px] h-[34px] flex items-center justify-center cursor-pointer text-uhc-buttercream hover:text-uhc-sunburst transition-all hover:scale-105 active:scale-95"
          >
            <svg
              viewBox="0 0 46 34"
              fill="currentColor"
              className="w-full h-full"
              aria-hidden="true"
            >
              <path d="M29 0L46 17L29 34H18L28 24H0V10H28L18 0H29Z" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
