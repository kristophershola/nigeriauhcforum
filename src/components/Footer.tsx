"use client";

import React from "react";
import Link from "next/link";
import { SVG_SHAPES } from "@/lib/shapes";
import { ProgramTicker } from "@/components/ProgramTicker";

export function Footer() {
  return (
    <footer className="bg-uhc-charcoal text-uhc-canvas w-full">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-20 pb-12">
        {/* Top Row: Brand + Link Columns */}
        <div className="flex flex-col md:flex-row justify-between gap-12 pb-20">
          {/* Left: Brand Wordmark + Language */}
          <div className="flex flex-col items-start gap-6">
            <Link
              href="/"
              aria-label="Feminist home"
              className="block w-[220px] h-[43px] text-uhc-buttercream [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
              dangerouslySetInnerHTML={{ __html: SVG_SHAPES.footerLogo }}
            />
            <div className="relative inline-flex items-center">
              <select
                aria-label="Select language"
                defaultValue="English"
                className="appearance-none bg-transparent text-uhc-canvas text-[15px] pr-6 py-1 cursor-pointer focus:outline-none font-[var(--font-mona)] [&::-ms-expand]:hidden hover:text-uhc-teal transition-colors"
                style={{ WebkitAppearance: "none", MozAppearance: "none" }}
              >
                <option value="English" className="text-uhc-charcoal">
                  English
                </option>
              </select>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                className="pointer-events-none absolute right-0 text-uhc-canvas"
                aria-hidden="true"
              >
                <path
                  d="M2 4.5L6 8.5L10 4.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right: 2 Link Columns */}
          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <ul className="flex flex-col gap-5">
              {[
                { label: "Programs", href: "/programs" },
                { label: "About", href: "/about" },
                { label: "Events", href: "/events" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-recoleta-label text-[16px] text-uhc-canvas dotted-underline hover:text-uhc-teal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <ul className="flex flex-col gap-5">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & conditions", href: "/terms-and-conditions" },
                { label: "Thank you", href: "/thank-you" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="type-recoleta-label text-[16px] text-uhc-canvas dotted-underline hover:text-uhc-teal transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-uhc-slate pt-4">
          <p>©Feminist 2026. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>
              Made in{" "}
              <a
                href="https://www.framer.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="uppercase tracking-wider text-uhc-slate hover:text-uhc-teal transition-colors"
              >
                Framer
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Ticker Pinned Flush */}
      <ProgramTicker />
    </footer>
  );
}
