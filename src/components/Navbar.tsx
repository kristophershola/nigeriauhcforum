"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { SVG_SHAPES } from "@/lib/shapes";
import { SPRING_SNAPPY } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Programs", href: "/programs" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <div
        ref={navRef}
        className="pointer-events-auto w-full max-w-[396px] bg-uhc-canvas text-uhc-deep-indigo shadow-[0_2px_16px_color-mix(in_srgb,var(--uhc-charcoal)_10%,transparent)]"
      >
        {/* Top bar */}
        <div className="h-[58px] px-5 flex items-center justify-between">
          <Link
            href="/"
            aria-label="Feminist home"
            className="block h-[24px] w-[116px] text-uhc-deep-indigo [&_svg]:w-full [&_svg]:h-full [&_path]:fill-current"
            dangerouslySetInnerHTML={{ __html: SVG_SHAPES.headerLogo }}
          />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="w-9 h-9 flex items-center justify-center cursor-pointer rounded-sm transition-transform active:scale-95"
          >
            <motion.div
              animate={{ rotate: open ? 45 : 0 }}
              transition={SPRING_SNAPPY}
              className="grid grid-cols-2 gap-[3px]"
            >
              <span className="w-[7px] h-[7px] bg-uhc-deep-indigo block" />
              <span className="w-[7px] h-[7px] bg-uhc-deep-indigo block" />
              <span className="w-[7px] h-[7px] bg-uhc-deep-indigo block" />
              <span className="w-[7px] h-[7px] bg-uhc-deep-indigo block" />
            </motion.div>
          </button>
        </div>

        {/* Animated dropdown */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={SPRING_SNAPPY}
              className="overflow-hidden border-t border-uhc-deep-indigo/15"
              aria-label="Primary navigation"
            >
              <ul className="px-5 py-4 flex flex-col gap-3">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ ...SPRING_SNAPPY, delay: idx * 0.04 }}
                    >
                      <Link
                        href={item.href}
                        className={`block py-1.5 type-h4 text-[24px] transition-colors ${
                          isActive
                            ? "text-uhc-teal"
                            : "text-uhc-deep-indigo hover:text-uhc-teal"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
