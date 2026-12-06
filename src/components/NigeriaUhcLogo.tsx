"use client";

import React, { useId } from "react";

interface NigeriaUhcLogoProps {
  /** "light" for light backgrounds (Navbar); "dark" for dark backgrounds (Footer) */
  variant?: "light" | "dark";
  className?: string;
}

export function NigeriaUhcLogo({
  variant = "light",
  className = "",
}: NigeriaUhcLogoProps) {
  const titleId = useId();
  const topTextFill = variant === "dark" ? "var(--uhc-canvas)" : "#2B363E";
  const bottomTextFill = variant === "dark" ? "var(--uhc-canvas)" : "#26323A";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 250"
      role="img"
      aria-labelledby={titleId}
      className={`block ${className}`}
    >
      <title id={titleId}>Nigeria UHC Forum Logo</title>

      <g id="nigeria" fill={topTextFill}>
        <path d="M22 15 H30 L68.5 44.5 V15 H76 V52 H68 L29.5 22.5 V52 H22 Z" />
        <path d="M120 15 H127.5 V52 H120 Z" />
        <path d="M224.6 23.4 A29 19 0 1 0 226.5 41.2 V32.2 H201 V37.2 H219.5 V39.3 A21.5 13.8 0 1 1 218.2 26.2 Z" />
        <path d="M269 15 H315 V20.2 H276.5 V30.8 H310 V35.8 H276.5 V46.8 H315 V52 H269 Z" />
        <path d="M357 15 H387 A18.5 10.75 0 0 1 392 36.1 L408 52 H399 L383.5 36.5 H364.5 V52 H357 Z M364.5 20.2 V31.3 H386.5 A11.5 5.55 0 0 0 386.5 20.2 Z" />
        <path d="M452 15 H459.5 V52 H452 Z" />
        <path d="M529.5 15 H538.5 L563 52 H554.5 L548.2 42.5 H519.8 L513.5 52 H505 Z M534 21.1 L523.1 37.5 H544.9 Z" />
      </g>

      <g id="uhc">
        <path
          fill="#3B87B5"
          d="M20 59 H46 V131 A57 31 0 0 0 160 131 V59 H186 V132 A83 49 0 0 1 20 132 Z"
        />
        <path
          fill="#2A8F7E"
          d="M212 59 H238 V107 H351 V59 H377 V180 H351 V125 H238 V180 H212 Z"
        />
        <path
          fill="#D8D63C"
          d="M579.3 92.1 A96 62.5 0 1 0 579.3 146.9 L555.9 138.6 A70 43.5 0 1 1 555.9 100.4 Z"
        />
      </g>

      <g id="forum" fill={bottomTextFill}>
        <path d="M46 190 H103 V199 H61 V208.5 H98 V217 H61 V235 H46 Z" />
        <path d="M173.5 189 A37.5 23.5 0 1 1 173.5 236 A37.5 23.5 0 1 1 173.5 189 Z M173.5 198 A21.5 14.5 0 1 0 173.5 227 A21.5 14.5 0 1 0 173.5 198 Z" />
        <path d="M244 190 H282 A25 13.75 0 0 1 291 216.6 L311 235 H292 L273 217.5 H259 V235 H244 Z M259 198.5 V209 H282 A10 5.25 0 0 0 282 198.5 Z" />
        <path d="M344 190 H359 V216 A19.5 11 0 0 0 398 216 V190 H413 V216 A34.5 20 0 0 1 344 216 Z" />
        <path d="M446 190 H465 L492 222.5 L519 190 H538 V235 H524 V202.5 L497 235 H487 L460 202.5 V235 H446 Z" />
      </g>
    </svg>
  );
}
