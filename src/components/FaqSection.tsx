"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EyebrowTag } from "@/components/EyebrowTag";
import { SPRING_ACCORDION, SPRING_SNAPPY, VIEWPORT_ONCE } from "@/lib/motion";

const FAQ_ITEMS = [
  {
    q: "Who can join your programs?",
    a: "Our programs are designed for women at different stages of their careers, from those just starting out to experienced professionals looking to grow.",
  },
  {
    q: "Are your programs free to join?",
    a: "Some programs are free, while others are paid or funded depending on the format. You’ll find the cost listed with each program.",
  },
  {
    q: "Can I join a program online?",
    a: "Yes. We offer online, in-person, and hybrid programs depending on the program and location.",
  },
  {
    q: "How do I apply for a program?",
    a: "Choose the program you’re interested in and follow the application link. You’ll find all important dates and requirements there.",
  },
  {
    q: "Can organizations partner with you?",
    a: "Yes. We work with companies and organizations on programs, events, mentorship, funding, and other partnership opportunities.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-uhc-deep-indigo text-uhc-canvas py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-14">
          <EyebrowTag label="FAQ'S" variant="sunburst" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={SPRING_SNAPPY}
            className="type-h2 text-uhc-sky-wash editorial-indent max-w-[520px]"
          >
            Things you might be wondering.
          </motion.h2>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_SNAPPY, delay: idx * 0.06 }}
                className="bg-uhc-canvas text-uhc-charcoal overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 md:px-8 py-6 flex items-center justify-between gap-6 text-left cursor-pointer"
                >
                  <span className="type-recoleta-quote-sm text-[18px] md:text-[20px] text-uhc-charcoal">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={SPRING_ACCORDION}
                    className="w-6 h-6 shrink-0 flex items-center justify-center text-uhc-deep-indigo text-[24px] leading-none font-light"
                    aria-hidden="true"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={SPRING_ACCORDION}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-8 pb-6 pt-0">
                        <p className="type-h5 text-[16px] md:text-[18px] text-uhc-slate max-w-[780px] leading-[1.45]">
                          {item.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
