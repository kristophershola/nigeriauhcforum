"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { CtaButton } from "@/components/CtaButton";
import { ProgramTicker } from "@/components/ProgramTicker";
import { SvgMaskImage } from "@/components/SvgMaskImage";
import { HerStorySection } from "@/components/HerStorySection";
import { PartnersSection } from "@/components/PartnersSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { EventCard, ALL_EVENTS } from "@/components/EventCard";
import { SVG_SHAPES } from "@/lib/shapes";
import {
  SPRING_SNAPPY,
  SPRING_BOUNCY,
  SPRING_SLOW,
  ROTATE_20S,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const OFFER_CARDS = [
  {
    title: "Workshops",
    description:
      "Practical Workshops For Building Skills That Move Careers Forward.",
    image: "/images/uCdz7a5zQNJbKggRwj4j6dg3IPA.png",
    barBg: "var(--uhc-sky-wash)",
    underlineColor: "var(--uhc-deep-ocean)",
    href: "/programs#workshops",
  },
  {
    title: "Internships",
    description: "Real Work Experience That Helps Women Start Their Careers.",
    image: "/images/7mFCieXKUkjwFrOzQr10blzblc.png",
    barBg: "var(--uhc-sunburst)",
    underlineColor: "var(--uhc-ochre)",
    href: "/programs#internships",
  },
  {
    title: "Fellowships",
    description: "A Fellowship For Women Ready To Grow Into Leadership.",
    image: "/images/A8TWxz9565zHUQEDRPpngiuwTg.png",
    barBg: "var(--uhc-mint)",
    underlineColor: "var(--uhc-deep-teal)",
    href: "/programs#fellowships",
  },
];

const BEYOND_ITEMS = [
  {
    title: "Practical Experience",
    description:
      "Work on real projects that turn new skills into experience you can use.",
  },
  {
    title: "Personal Mentorship",
    description:
      "Learn alongside mentors who can offer guidance, feedback, and perspective.",
  },
  {
    title: "Career Connections",
    description:
      "Meet employers, peers, and partners who can open doors to what comes next.",
  },
];

export default function HomePage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="relative w-full bg-uhc-deep-indigo text-uhc-canvas pt-[100px] md:pt-[118px] flex flex-col justify-between min-h-[760px] lg:min-h-[840px]">
        {/* Rotating 4-petal sunburst flower (exact 20s linear infinite) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={ROTATE_20S}
          aria-hidden="true"
          className="hidden md:block absolute top-[96px] left-[44px] w-[72px] h-[72px] text-uhc-sunburst pointer-events-none [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
          dangerouslySetInnerHTML={{ __html: SVG_SHAPES.flowerFourPetal }}
        />

        <div className="max-w-[1280px] w-full mx-auto px-6 md:px-10 pt-10 md:pt-16 pb-16 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Hero Left/Center Typography */}
            <div className="lg:col-span-9 flex flex-col items-start">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_SNAPPY, delay: 0.1 }}
                className="type-h1 text-uhc-sky-wash editorial-indent max-w-[820px]"
              >
                We Empowering Women To Achieve And Thrive.
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...SPRING_SNAPPY, delay: 0.35 }}
                className="mt-10 md:mt-12 md:ml-[240px] flex flex-col items-start gap-7"
              >
                <h4 className="type-h4 text-uhc-canvas text-[24px] md:text-[28px] max-w-[260px] leading-[1.15]">
                  get skills, jobs, and confidence.
                </h4>
                <CtaButton label="Start Your Journey" href="/programs" />
              </motion.div>
            </div>

            {/* Hero Right Keyhole Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ ...SPRING_SLOW, delay: 0.2 }}
              className="lg:col-span-3 flex justify-center lg:justify-end"
            >
              <div className="w-[210px] md:w-[232px]">
                <SvgMaskImage
                  mask="heroKeyhole"
                  src="/images/Enu4cHZCaJ1isDCREV3ouifxFw.png"
                  alt="Smiling woman portrait in buttercream keyhole frame"
                  bgColor="var(--uhc-buttercream)"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Marquee Ticker */}
        <ProgramTicker />
      </section>

      {/* 2. OUR IMPACT SECTION */}
      <section
        id="our-impact"
        className="w-full bg-uhc-canvas pt-24 md:pt-32 pb-20"
      >
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 mb-14 md:mb-16">
          <div className="mb-8">
            <EyebrowTag label="OUR IMPACT" variant="teal" />
          </div>

          <div className="max-w-[540px]">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h3 text-uhc-charcoal editorial-indent mb-6"
            >
              The Impact We’ve Made In Women’s Empowerment.
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SNAPPY, delay: 0.15 }}
              className="type-recoleta-label text-[16px] leading-[1.4] text-uhc-slate md:ml-[148px] max-w-[270px]"
            >
              Six Years Of Creating Opportunities For Women To Learn, Work,
              Lead, And Grow.
            </motion.p>
          </div>
        </div>

        {/* Staggered Right-Aligned Pill Stat Bars */}
        <div className="w-full flex flex-col items-end gap-0 pl-6 md:pl-16">
          {[
            {
              value: "6+",
              label: "YEARS RUNNING",
              bg: "var(--uhc-sky-wash)",
              numberColor: "var(--uhc-deep-indigo)",
              labelColor: "var(--uhc-deep-indigo)",
              widthClass: "w-[80%] sm:w-[68%] lg:w-[54%]",
              delay: 0.05,
            },
            {
              value: "80%",
              label: "JOB PLACEMENT RATE",
              bg: "var(--uhc-cerulean)",
              numberColor: "var(--uhc-canvas)",
              labelColor: "var(--uhc-canvas)",
              widthClass: "w-[90%] sm:w-[78%] lg:w-[65%]",
              delay: 0.18,
            },
            {
              value: "500+",
              label: "WOMEN EMPOWERED",
              bg: "var(--uhc-deep-indigo)",
              numberColor: "var(--uhc-sunburst)",
              labelColor: "var(--uhc-canvas)",
              widthClass: "w-[98%] sm:w-[88%] lg:w-[76%]",
              delay: 0.3,
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SNAPPY, delay: stat.delay }}
              className={`${stat.widthClass} rounded-l-full py-7 md:py-9 px-8 md:px-14 flex items-center gap-6 md:gap-8`}
              style={{ backgroundColor: stat.bg }}
            >
              <span
                className="font-semibold text-[48px] md:text-[68px] leading-none tracking-[-0.02em]"
                style={{
                  fontFamily: "var(--font-recoleta-semibold)",
                  color: stat.numberColor,
                }}
              >
                {stat.value}
              </span>
              <span
                className="type-eyebrow text-[13px] md:text-[15px] tracking-[0.04em]"
                style={{ color: stat.labelColor }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED QUOTE SPOTLIGHT — ELIZABETH */}
      <section className="w-full bg-uhc-canvas pt-8">
        <div className="w-full bg-uhc-white rounded-t-[40px] md:rounded-t-[56px] py-20 md:py-28 px-6 md:px-10">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-2 self-start md:pt-2">
              <span className="type-eyebrow text-uhc-charcoal text-[14px]">
                ELIZABETH
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SLOW}
              className="md:col-span-4 flex justify-center md:justify-start"
            >
              <div className="w-[210px] md:w-[230px]">
                <SvgMaskImage
                  mask="elizabethSquircle"
                  src="/images/qbK2f1NyWDhV0Aebb0yLc3QWc.png"
                  alt="Elizabeth smiling"
                  bgGradient={{
                    from: "var(--uhc-periwinkle)",
                    to: "var(--uhc-mint)",
                  }}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SNAPPY, delay: 0.15 }}
              className="md:col-span-6"
            >
              <h2 className="type-h2 text-uhc-deep-indigo editorial-indent text-[32px] md:text-[42px] leading-[1.1]">
                “This Program Gave Me The Confidence To Move Forward.”
              </h2>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE OFFER SECTION */}
      <section
        id="what-we-offer"
        className="w-full bg-uhc-deep-indigo text-uhc-canvas py-24 md:py-32 px-6 md:px-10"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-16">
            <EyebrowTag label="WHAT WE OFFER" variant="sunburst" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-sky-wash editorial-indent max-w-[540px]"
            >
              Programs Designed To Help Women Move Forward.
            </motion.h2>
          </div>

          {/* 3-Column Program Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OFFER_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_BOUNCY, delay: idx * 0.1 }}
              >
                <Link
                  href={card.href}
                  className="group block relative overflow-hidden bg-uhc-white"
                >
                  <div className="aspect-[4/4.3] w-full overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  {/* Colored bottom bar */}
                  <div
                    className="px-6 py-5 transition-all duration-300 text-uhc-charcoal"
                    style={{ backgroundColor: card.barBg }}
                  >
                    <h4 className="type-h4 text-[26px] md:text-[28px] text-uhc-charcoal">
                      {card.title}
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-[1.35] text-uhc-charcoal/85">
                      {card.description}
                    </p>
                    <span
                      className="inline-block mt-4 type-eyebrow text-[12px] tracking-[0.04em] pb-[3px] border-b-2 border-dotted text-uhc-charcoal"
                      style={{ borderBottomColor: card.underlineColor }}
                    >
                      Find out more
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HER STORY SECTION */}
      <HerStorySection />

      {/* 6. OUR PARTNERS SECTION */}
      <PartnersSection />

      {/* 7. BEYOND THE PROGRAM SECTION */}
      <section className="w-full bg-uhc-canvas py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-16">
            <EyebrowTag label="BEYOND THE PROGRAM" variant="teal" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent max-w-[540px]"
            >
              Support That Goes Beyond The Classroom.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left tall brainstorming photo */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SLOW}
              className="lg:col-span-5 relative"
            >
              <div className="w-full overflow-hidden aspect-[4/4.6]">
                <img
                  src="/images/0H5b1OmkbHrH2iViP2lWasduIMY.png"
                  alt="Woman in an orange sweater writing on sticky notes during a brainstorming session"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            {/* Right 3 stacked rows separated by dotted dividers */}
            <div className="lg:col-span-7 flex flex-col">
              {BEYOND_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ ...SPRING_SNAPPY, delay: idx * 0.1 }}
                  className={`py-8 ${
                    idx !== 0
                      ? "border-t-2 border-dotted border-uhc-periwinkle"
                      : "pt-0"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="w-3.5 h-3.5 bg-uhc-teal rotate-45 inline-block shrink-0" />
                    <h4 className="type-h4 text-uhc-charcoal">{item.title}</h4>
                  </div>
                  <p className="type-h5 text-uhc-slate text-[18px] leading-[1.4] pl-7 max-w-[540px]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS CAROUSEL SECTION */}
      <TestimonialsSection />

      {/* 9. UPCOMING EVENTS SECTION */}
      <section className="w-full bg-uhc-canvas py-24 md:py-32 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-14">
            <EyebrowTag label="UPCOMING" variant="teal" />
            <div className="flex flex-col items-start md:items-end gap-4 max-w-[560px]">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={SPRING_SNAPPY}
                className="type-h2 text-uhc-charcoal editorial-indent"
              >
                Events Bringing Women Together To Learn And Connect.
              </motion.h2>
              <Link
                href="/events"
                className="type-recoleta-label text-uhc-deep-indigo dotted-underline hover:text-uhc-teal transition-colors"
              >
                View all
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ALL_EVENTS.slice(0, 3).map((ev, i) => (
              <EventCard key={ev.title} event={ev} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. PRE-FOOTER CTA BANNER */}
      <section className="w-full bg-uhc-deep-indigo text-uhc-canvas py-24 md:py-28 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h1 text-uhc-sky-wash editorial-indent text-[42px] md:text-[64px] leading-[1.05]"
            >
              Help Us Create More Opportunities For Women.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SNAPPY, delay: 0.15 }}
              className="mt-8 md:ml-[148px] flex flex-col items-start gap-7"
            >
              <p className="type-body text-uhc-canvas/90 max-w-[360px] text-[17px] leading-[1.4]">
                Your support helps more women access training, mentorship, and
                career opportunities.
              </p>
              <CtaButton label="Start Your Journey" href="/programs" />
            </motion.div>
          </div>

          {/* 3-Arch Cutout Group Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_SLOW}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[380px]">
              <SvgMaskImage
                mask="ctaThreeArch"
                src="/images/fKPjHsub6DxwMdMofAO5ztkMf0.png"
                alt="Group of smiling women together"
                bgColor="var(--uhc-white)"
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
