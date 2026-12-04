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
    bg: "#FF852F",
    color: "#1D1707",
    rounded: false,
    iconSvg: SVG_SHAPES.iconSkills,
  },
  {
    label: "LEADERSHIP",
    bg: "#FFA5C8",
    color: "#1D1707",
    rounded: true,
    iconSvg: SVG_SHAPES.iconLeadership,
  },
  {
    label: "MENTORSHIP",
    bg: "#4E019D",
    color: "#FFFFFF",
    rounded: false,
    iconSvg: SVG_SHAPES.iconMentorship,
  },
  {
    label: "OPPORTUNITY",
    bg: "#691036",
    color: "#FFFFFF",
    rounded: true,
    iconSvg: SVG_SHAPES.iconOpportunity,
  },
  {
    label: "COMMUNITY",
    bg: "#FFB497",
    color: "#760533",
    rounded: false,
    iconSvg: SVG_SHAPES.iconCommunity,
  },
  {
    label: "CAREER",
    bg: "#C8F341",
    color: "#1E5C46",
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
