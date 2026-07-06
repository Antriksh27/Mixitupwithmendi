"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingDecorationProps extends HTMLMotionProps<"div"> {
  speed?: "slow" | "normal" | "fast";
  children: React.ReactNode;
}

export function FloatingDecoration({ speed = "normal", className, children, ...props }: FloatingDecorationProps) {
  const speeds = {
    slow: "animate-[float_10s_ease-in-out_infinite]",
    normal: "animate-[float_6s_ease-in-out_infinite]",
    fast: "animate-[float_4s_ease-in-out_infinite]",
  };

  return (
    <motion.div
      className={cn("absolute pointer-events-none z-0", speeds[speed], className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
