"use client";

import React from "react";
import { motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { SvgMaskImage } from "@/components/SvgMaskImage";
import { PartnersSection } from "@/components/PartnersSection";
import { SVG_SHAPES } from "@/lib/shapes";
import {
  SPRING_SNAPPY,
  SPRING_BOUNCY,
  SPRING_SLOW,
  ROTATE_20S,
  VIEWPORT_ONCE,
} from "@/lib/motion";

const VALUES = [
  {
    num: "01",
    title: "Access",
    desc: "Good opportunities should be easier for every woman to reach.",
  },
  {
    num: "02",
    title: "Opportunity",
    desc: "Women should have the tools and support to keep moving forward.",
  },
  {
    num: "03",
    title: "Community",
    desc: "Strong connections create space to learn, share, and grow together.",
  },
  {
    num: "04",
    title: "Leadership",
    desc: "More women should have the opportunity to lead and make decisions.",
  },
];

const TEAM = [
  {
    name: "Sofia Chen",
    role: "Founder & CEO",
    image: "/images/RrKt9C48KLymNzxHGQny5rkskno.png",
    bg: "var(--uhc-periwinkle)",
  },
  {
    name: "Maya Thompson",
    role: "Programs Director",
    image: "/images/FaibFurQGmZ6CwujbIsNALpoY.png",
    bg: "var(--uhc-mint)",
  },
  {
    name: "Amara Lewis",
    role: "Partnerships Lead",
    image: "/images/rnbQTG3XYzp3Zps6IVAgVOV5Jy0.png",
    bg: "var(--uhc-sky-wash)",
  },
  {
    name: "Elena Rossi",
    role: "Community Director",
    image: "/images/mgYxeBhi9DHGLvHJhukaasiTqmU.png",
    bg: "var(--uhc-buttercream)",
  },
  {
    name: "Nora Williams",
    role: "Learning & Development",
    image: "/images/RB9IVH8a47J56G5nkHv3x3uYeWg.png",
    bg: "var(--uhc-sunburst)",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-clip bg-uhc-canvas">
      {/* 1. ABOUT HERO */}
      <section className="relative w-full bg-uhc-canvas pt-[120px] md:pt-[140px] pb-20 px-6 md:px-10">
        <div className="max-w-[1280px] mx-auto relative">
          {/* Decorative Cobalt Ticket Sticker (top-left) */}
          <motion.div
            initial={{ opacity: 0, rotate: -18, scale: 0.85 }}
            animate={{ opacity: 1, rotate: -12, scale: 1 }}
            transition={SPRING_BOUNCY}
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-2 w-[78px] h-[54px] text-uhc-cobalt [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.ticketSticker }}
          />

          {/* Decorative Teal Spinning 4-Petal Flower (right) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={ROTATE_20S}
            aria-hidden="true"
            className="hidden md:block absolute top-[210px] right-4 w-[70px] h-[70px] text-uhc-teal [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.flowerFourPetal }}
          />

          {/* Centered Zig-Zag Masked Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={SPRING_SLOW}
            className="w-full max-w-[770px] mx-auto mb-14"
          >
            <SvgMaskImage
              mask="aboutZigzag"
              src="/images/slufHX4sJcPIB6t9BUwlXqJjb4w.png"
              alt="Audience of women smiling together at a community event"
              className="w-full h-auto"
            />
          </motion.div>

          {/* Bottom Split Row: H2 Left + Intro Copy Right */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: 0.15 }}
              className="md:col-span-7 type-h2 text-uhc-charcoal editorial-indent text-[32px] md:text-[44px]"
            >
              We’re Helping Women Build Better Futures For Themselves.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING_SNAPPY, delay: 0.25 }}
              className="md:col-span-5 type-recoleta-label text-[16px] leading-[1.45] text-uhc-slate md:text-right max-w-[360px] md:ml-auto"
            >
              We Create Opportunities For Women To Build Practical Skills, Grow
              Their Careers, And Connect With People Who Can Help Them Move
              Forward.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. OUR PARTNERS */}
      <PartnersSection />

      {/* 3. OUR GOAL SECTION (Deep Indigo) */}
      <section className="w-full bg-uhc-deep-indigo text-uhc-canvas py-24 md:py-32 px-6 md:px-10 mt-10">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-8">
            <EyebrowTag label="OUR GOAL" variant="sunburst" />
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h3 text-uhc-sky-wash editorial-indent"
            >
              We Started With A Simple Goal: Give More Women Access To
              Opportunity.
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ ...SPRING_SNAPPY, delay: 0.12 }}
              className="type-body text-uhc-canvas/90 max-w-[480px] text-[17px] leading-[1.5]"
            >
              Feminist began with a small group of women sharing skills,
              contacts and honest advice. The need was clear: talent was there,
              but access to training and a supportive network.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_SLOW}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[460px]">
              <SvgMaskImage
                mask="teamPill"
                src="/images/bh9NhuboXFJoAOMw5qrf7vv7HzA.png"
                alt="Group of women laughing together on a mustard velvet couch"
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. OUR VALUES SECTION */}
      <section
        id="our-values"
        className="w-full bg-uhc-canvas py-24 md:py-32 px-6 md:px-10"
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-start gap-8 lg:sticky lg:top-[100px]">
            <EyebrowTag label="OUR VALUES" variant="teal" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent"
            >
              What Shapes The Way We Support Women.
            </motion.h2>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            {VALUES.map((val, idx) => (
              <motion.div
                key={val.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_BOUNCY, delay: idx * 0.08 }}
                className="bg-uhc-white p-7 md:p-9 flex flex-col sm:flex-row sm:items-start gap-6 md:gap-10"
              >
                <span className="type-h3 text-uhc-cobalt leading-none shrink-0">
                  {val.num}
                </span>
                <div className="flex flex-col gap-2">
                  <h4 className="type-h4 text-uhc-charcoal">{val.title}</h4>
                  <p className="type-body text-uhc-slate text-[16px]">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR TEAM SECTION */}
      <section
        id="our-team"
        className="w-full bg-uhc-canvas pt-8 pb-28 px-6 md:px-10"
      >
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-16">
            <EyebrowTag label="OUR TEAM" variant="teal" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={SPRING_SNAPPY}
              className="type-h2 text-uhc-charcoal editorial-indent max-w-[520px]"
            >
              Women Who Make The Work Happen.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {TEAM.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_BOUNCY, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-full max-w-[330px] mb-5">
                  <SvgMaskImage
                    mask="teamPill"
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    bgColor={member.bg}
                    className="w-full h-auto"
                  />
                </div>
                <h4 className="type-h4 text-uhc-charcoal text-[26px]">
                  {member.name}
                </h4>
                <p className="text-[15px] text-uhc-slate mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
