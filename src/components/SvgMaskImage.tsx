"use client";

import React, { useId } from "react";
import { MASK_PATHS } from "@/lib/shapes";

type MaskName = keyof typeof MASK_PATHS;

interface SvgMaskImageProps {
  mask: MaskName;
  src: string;
  alt: string;
  className?: string;
  bgColor?: string;
  preserveAspectRatio?: string;
}

export function SvgMaskImage({
  mask,
  src,
  alt,
  className = "",
  bgColor,
  preserveAspectRatio = "xMidYMid slice",
}: SvgMaskImageProps) {
  const uid = useId().replace(/:/g, "");
  const def = MASK_PATHS[mask];
  const clipId = `clip-${mask}-${uid}`;
  const [, , vbW, vbH] = def.viewBox.split(" ").map(Number);

  return (
    <svg
      viewBox={def.viewBox}
      className={`block ${className}`}
      role="img"
      aria-label={alt}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id={clipId}>
          {def.paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </clipPath>
      </defs>
      {bgColor &&
        def.paths.map((d, i) => <path key={`bg-${i}`} d={d} fill={bgColor} />)}
      <image
        href={src}
        x={0}
        y={0}
        width={vbW}
        height={vbH}
        preserveAspectRatio={preserveAspectRatio}
        clipPath={`url(#${clipId})`}
      />
    </svg>
  );
}
