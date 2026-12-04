"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { SVG_SHAPES } from "@/lib/shapes";
import { SPRING_BOUNCY, VIEWPORT_ONCE } from "@/lib/motion";

export interface EventItem {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  price: string;
  accentBg: string;
  accentText: string;
}

export const ALL_EVENTS: EventItem[] = [
  {
    title: "Women Who Build Strong Communities",
    description:
      "An evening of conversations with women building careers, businesses, and stronger communities.",
    date: "2026-10-18",
    time: "18:00–20:00",
    location: "London",
    price: "Free",
    accentBg: "var(--uhc-periwinkle)",
    accentText: "var(--uhc-deep-indigo)",
  },
  {
    title: "Career Conversations for women's",
    description:
      "Practical advice on career moves, interviews, workplace confidence, and finding the right opportunities.",
    date: "2026-11-06",
    time: "18:00–19:30",
    location: "Online",
    price: "Free",
    accentBg: "var(--uhc-mint)",
    accentText: "var(--uhc-deep-teal)",
  },
  {
    title: "Women In Leadership to lead",
    description:
      "Practical advice on career moves, interviews, workplace confidence, and finding the right opportunities.",
    date: "2026-11-21",
    time: "14:00–16:00",
    location: "London",
    price: "Free",
    accentBg: "var(--uhc-buttercream)",
    accentText: "var(--uhc-charcoal)",
  },
  {
    title: "Build Your Network and lead",
    description:
      "Meet women from different industries, exchange ideas, and build professional connections that last.",
    date: "2026-12-03",
    time: "18:00–19:30",
    location: "Online",
    price: "Free",
    accentBg: "var(--uhc-sky-wash)",
    accentText: "var(--uhc-deep-ocean)",
  },
];

export function EventCard({
  event,
  index = 0,
}: {
  event: EventItem;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ ...SPRING_BOUNCY, delay: index * 0.08 }}
      className="h-full"
    >
      <Link
        href="/contact"
        className="group flex flex-col h-full bg-uhc-white overflow-hidden transition-transform duration-300 hover:-translate-y-1 shadow-[0_2px_12px_color-mix(in_srgb,var(--uhc-charcoal)_6%,transparent)]"
      >
        {/* Colored Top Header */}
        <div
          className="px-6 py-7 min-h-[126px] flex items-center"
          style={{ backgroundColor: event.accentBg, color: event.accentText }}
        >
          <h4 className="type-h4 text-[26px] leading-[1.12]">{event.title}</h4>
        </div>

        {/* White Body */}
        <div className="px-6 py-7 flex-1 flex flex-col justify-between gap-6 bg-uhc-white">
          <p className="text-[15px] leading-[1.45] text-uhc-slate">
            {event.description}
          </p>

          <div>
            <hr className="dotted-divider mb-5" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-uhc-slate">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-[12px] h-[13px] inline-block text-uhc-slate [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
                  dangerouslySetInnerHTML={{ __html: SVG_SHAPES.iconCalendar }}
                />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-[12px] h-[12px] inline-block text-uhc-slate [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
                  dangerouslySetInnerHTML={{ __html: SVG_SHAPES.iconClock }}
                />
                {event.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-[11px] h-[14px] inline-block text-uhc-slate [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
                  dangerouslySetInnerHTML={{ __html: SVG_SHAPES.iconPin }}
                />
                {event.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-[8px] h-[12px] inline-block text-uhc-slate [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
                  dangerouslySetInnerHTML={{ __html: SVG_SHAPES.iconDollar }}
                />
                {event.price}
              </span>
            </div>
          </div>
        </div>

        {/* Colored Bottom Register Bar */}
        <div
          className="px-6 h-[52px] flex items-center justify-between"
          style={{ backgroundColor: event.accentBg, color: event.accentText }}
        >
          <span className="type-recoleta-label text-[16px] font-medium">
            Register
          </span>
          <span
            className="w-[26px] h-[15px] inline-block transition-transform duration-300 group-hover:translate-x-1.5 [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.dottedArrow }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
