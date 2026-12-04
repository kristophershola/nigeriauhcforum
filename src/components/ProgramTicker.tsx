"use client";

import React from "react";
import { SVG_SHAPES } from "@/lib/shapes";

interface PillItem {
  label: string;
  bg: string;
  color: string;
  rounded: boolean;
  iconSvg: string;
}

const PILL_ITEMS: PillItem[] = [
  {
    label: "SKILLS",
    bg: "var(--uhc-cerulean)",
    color: "var(--uhc-canvas)",
    rounded: false,
    iconSvg: SVG_SHAPES.iconSkills,
  },
  {
    label: "LEADERSHIP",
    bg: "var(--uhc-mint)",
    color: "var(--uhc-deep-teal)",
    rounded: true,
    iconSvg: SVG_SHAPES.iconLeadership,
  },
  {
    label: "MENTORSHIP",
    bg: "var(--uhc-cobalt)",
    color: "var(--uhc-canvas)",
    rounded: false,
    iconSvg: SVG_SHAPES.iconMentorship,
  },
  {
    label: "OPPORTUNITY",
    bg: "var(--uhc-deep-teal)",
    color: "var(--uhc-canvas)",
    rounded: true,
    iconSvg: SVG_SHAPES.iconOpportunity,
  },
  {
    label: "COMMUNITY",
    bg: "var(--uhc-sky-wash)",
    color: "var(--uhc-charcoal)",
    rounded: false,
    iconSvg: SVG_SHAPES.iconCommunity,
  },
  {
    label: "CAREER",
    bg: "var(--uhc-sunburst)",
    color: "var(--uhc-charcoal)",
    rounded: true,
    iconSvg: SVG_SHAPES.iconCareer,
  },
];

function PillRow() {
  return (
    <div className="flex items-stretch shrink-0">
      {PILL_ITEMS.map((item) => (
        <div
          key={item.label}
          className={`h-[48px] px-6 flex items-center gap-2.5 shrink-0 ${
            item.rounded ? "rounded-full" : "rounded-none"
          }`}
          style={{ backgroundColor: item.bg, color: item.color }}
        >
          <span
            className="w-[18px] h-[18px] flex items-center justify-center shrink-0 [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: item.iconSvg }}
          />
          <span className="type-pill whitespace-nowrap">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function ProgramTicker({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full overflow-hidden select-none ${className}`}
      aria-label="Program pillars"
    >
      <div className="animate-marquee">
        {/* Repeat enough times so seamless -50% loop never shows a gap on ultra-wide screens */}
        <PillRow />
        <PillRow />
        <PillRow />
        <PillRow />
      </div>
    </div>
  );
}
