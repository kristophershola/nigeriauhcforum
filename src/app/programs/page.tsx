"use client";

import React from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { ProgramTicker } from "@/components/ProgramTicker";
import { CtaButton } from "@/components/CtaButton";
import { HerStorySection } from "@/components/HerStorySection";
import { FaqSection } from "@/components/FaqSection";
import { SPRING_SNAPPY, SPRING_SLOW, VIEWPORT_ONCE } from "@/lib/motion";

const PROGRAMS = [
  {
    id: "workshops",
    badge: "Workshops",
    bg: "var(--uhc-sky-wash)",
    title: "Practical Workshops For Building Skills That Move Careers Forward.",
    description:
      "Our workshops give women practical skills they can use at work, during a job search, or while preparing for their next career move.",
    image: "/images/uCdz7a5zQNJbKggRwj4j6dg3IPA.png",
    format: "In Person + Online",
    duration: "2–4 Weeks",
    price: "FREE",
    cta: "Apply For Workshop",
  },
  {
    id: "internships",
    badge: "Internships",
    bg: "var(--uhc-sunburst)",
    title: "Real Work Experience That Helps Women Start Their Careers.",
    description:
      "Our internships give women the chance to work with experienced teams, contribute to real projects, and build practical workplace skills. Each placement combines hands-on experience with guidance and feedback from professionals.",
    image: "/images/7mFCieXKUkjwFrOzQr10blzblc.png",
    format: "In Person + Hybrid",
    duration: "2–4 Weeks",
    price: "Paid Placement",
    cta: "Apply For Internship",
  },
  {
    id: "fellowships",
    badge: "Fellowships",
    bg: "var(--uhc-mint)",
    title: "A Fellowship For Women Ready To Grow Into Leadership.",
    description:
      "Our fellowship supports women who are ready to take the next step in their careers and communities. Fellows receive mentorship, professional development, funding support, and access to a network of women and industry leaders.",
    image: "/images/A8TWxz9565zHUQEDRPpngiuwTg.png",
    format: "Hybrid",
    duration: "2–4 Weeks",
    price: "Fully Funded",
    cta: "Apply For Fellowship",
  },
];

export default function ProgramsPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Top Intro */}
      <section className="w-full bg-uhc-canvas pt-[150px] md:pt-[180px] pb-0">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 pb-24 md:pb-32">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <EyebrowTag label="WHAT WE OFFER" variant="teal" />
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent max-w-[600px]"
            >
              Programs Built Around How Women Learn, Work And Lead.
            </motion.h2>
          </div>
        </div>
        <ProgramTicker />
      </section>

      {/* Stacked Colored Program Detail Cards */}
      <section className="w-full bg-uhc-deep-indigo py-20 md:py-28 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
          {PROGRAMS.map((prog, idx) => (
            <motion.article
              key={prog.id}
              id={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SLOW, delay: idx * 0.08 }}
              className="w-full p-7 md:p-12 text-uhc-charcoal grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 items-stretch"
              style={{ backgroundColor: prog.bg }}
            >
              {/* Left Column: Badge + Heading + Description */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-6">
                <div className="flex flex-col items-start gap-6">
                  <EyebrowTag
                    label={prog.badge}
                    variant="indigo"
                    animate={false}
                  />
                  <h4 className="type-h4 editorial-indent text-[26px] md:text-[30px] leading-[1.12]">
                    {prog.title}
                  </h4>
                </div>
                <p className="text-[15px] leading-[1.5] text-uhc-charcoal/85">
                  {prog.description}
                </p>
              </div>

              {/* Center Column: Image */}
              <div className="lg:col-span-4 overflow-hidden aspect-[4/4.6] lg:aspect-auto">
                <img
                  src={prog.image}
                  alt={prog.badge}
                  className="w-full h-full object-cover min-h-[280px]"
                  loading="lazy"
                />
              </div>

              {/* Right Column: Format / Duration / Price + CTA */}
              <div className="lg:col-span-4 flex flex-col justify-between gap-8">
                <div className="flex flex-col divide-y divide-uhc-charcoal/20">
                  <div className="py-4 first:pt-0">
                    <span className="type-eyebrow text-[12px] text-uhc-charcoal/70 block mb-1">
                      Format
                    </span>
                    <p className="type-h4 text-[22px]">{prog.format}</p>
                  </div>
                  <div className="py-4">
                    <span className="type-eyebrow text-[12px] text-uhc-charcoal/70 block mb-1">
                      Duration
                    </span>
                    <p className="type-h4 text-[22px]">{prog.duration}</p>
                  </div>
                  <div className="py-4">
                    <span className="type-eyebrow text-[12px] text-uhc-charcoal/70 block mb-1">
                      Price
                    </span>
                    <p className="type-h4 text-[22px]">{prog.price}</p>
                  </div>
                </div>

                <div>
                  <CtaButton label={prog.cta} href="/contact" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Her Story Section */}
      <HerStorySection />

      {/* FAQ Section */}
      <FaqSection />
    </div>
  );
}
