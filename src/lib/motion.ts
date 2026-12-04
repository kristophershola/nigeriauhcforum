import type { Transition } from "motion/react";

// Exact animation timings & spring curves extracted from reference Framer bundles
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.4,
};

export const SPRING_BOUNCY: Transition = {
  type: "spring",
  bounce: 0.2,
  duration: 0.4,
};

export const SPRING_SLOW: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.8,
};

export const SPRING_MEDIUM: Transition = {
  type: "spring",
  bounce: 0,
  duration: 0.5,
};

export const SPRING_ACCORDION: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 40,
  mass: 1,
};

export const SPRING_CAROUSEL: Transition = {
  type: "spring",
  stiffness: 200,
  damping: 40,
  mass: 1,
};

export const TWEEN_EASE: Transition = {
  type: "tween",
  duration: 0.4,
  ease: [0.44, 0, 0.56, 1],
};

export const ROTATE_20S: Transition = {
  type: "tween",
  duration: 20,
  ease: [0, 0, 1, 1],
  repeat: Infinity,
};

export const ROTATE_10S: Transition = {
  type: "tween",
  duration: 10,
  ease: [0, 0, 1, 1],
  repeat: Infinity,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12 as const,
};
