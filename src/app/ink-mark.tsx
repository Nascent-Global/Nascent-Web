"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { motion } from "motion/react";

const inkTrail = "M 203 120 C 203 157 201 185 203 218 L 586 587 C 599 600 604 615 609 630";
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const mediaQuery = window.matchMedia(reducedMotionQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getReducedMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getServerReducedMotionPreference() {
  return false;
}

export default function InkMark() {
  const reduceMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    getServerReducedMotionPreference,
  );

  return (
    <div className="mark">
      <Image
        className="mark-image-light"
        src="/nascent-on-light.png"
        alt="Nascent"
        width={624}
        height={624}
        sizes="(max-width: 720px) 92vw, 82svh"
      />
      <Image
        className="mark-image-dark"
        src="/nascent-on-dark.png"
        alt="Nascent"
        width={639}
        height={624}
        sizes="(max-width: 720px) 92vw, 82svh"
      />
      {!reduceMotion && (
        <motion.svg
          className="ink-overlay"
          viewBox="0 0 639 720"
          aria-hidden="true"
        >
          <motion.path
            className="ink-trail"
            d={inkTrail}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 0, 1, 1, 0],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              repeatDelay: 0.45,
              times: [0, 0.12, 0.84, 0.92, 1],
              ease: "easeInOut",
            }}
          />
          <motion.g
            initial={{ x: 203, y: 120, opacity: 0, scale: 0.65 }}
            animate={{
              x: [203, 203, 586, 609],
              y: [120, 218, 587, 657],
              opacity: [0, 1, 1, 0],
              scale: [0.65, 0.85, 0.85, 1.1],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              repeatDelay: 0.45,
              times: [0, 0.12, 0.84, 1],
              ease: "easeInOut",
            }}
          >
            <path
              className="ink-drop"
              d="M 0 -12 C 5 -4 12 4 12 11 C 12 18 -12 18 -12 11 C -12 4 -5 -4 0 -12 Z"
            />
          </motion.g>
        </motion.svg>
      )}
    </div>
  );
}
