"use client";

import { motion } from "motion/react";

export function SparkleStar({
  className = "",
  color = "#EC4899",
  size = 24,
  delay = 0,
}: {
  className?: string;
  color?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.25, 1],
        rotate: [0, 12, -8, 0],
        opacity: [0.75, 1, 0.75],
      }}
      transition={{
        duration: 3.6,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      whileHover={{ scale: 1.4, rotate: 45 }}
      className={`cursor-pointer select-none ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
          fill={color}
        />
      </svg>
    </motion.div>
  );
}

export function FloatingHeart({
  className = "",
  color = "#F43F5E",
  size = 22,
  delay = 0,
}: {
  className?: string;
  color?: string;
  size?: number;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{
        y: [0, -7, 0],
        scale: [1, 1.15, 1],
      }}
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      whileHover={{ scale: 1.35, rotate: -10 }}
      className={`cursor-pointer select-none ${className}`}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
          fill={color}
        />
      </svg>
    </motion.div>
  );
}