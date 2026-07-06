"use client";
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  tailPos?: "bottom-left" | "bottom-right" | "top-left" | "top-right";
}
export function SpeechBubble({ children, tailPos = "bottom-left", className, ...props }: Props) {
  return (
    <motion.div 
      initial={{ scale: 0, rotate: -10 }}
      whileInView={{ scale: 1, rotate: 2 }}
      viewport={{ once: true }}
      transition={{ type: "spring", bounce: 0.6 }}
      className={cn("relative bg-white border-[6px] border-[var(--color-mendi-dark)] rounded-[var(--radius-3xl)] p-6 md:p-8 shadow-[8px_10px_0_var(--color-mendi-dark)] font-caveat text-3xl md:text-4xl text-[var(--color-mendi-dark)] z-40 max-w-sm rotate-human-1", className)}
      {...props}
    >
      {children}
      {/* SVG Tail */}
      <svg className={cn("absolute w-16 h-16 text-white", {
        "-bottom-12 left-8 rotate-0": tailPos === "bottom-left",
        "-bottom-12 right-8 -scale-x-100": tailPos === "bottom-right",
        "-top-12 left-8 scale-y-[-1]": tailPos === "top-left",
        "-top-12 right-8 scale-x-[-1] scale-y-[-1]": tailPos === "top-right",
      })} viewBox="0 0 100 100" style={{ filter: "drop-shadow(8px 10px 0px var(--color-mendi-dark))" }}>
        <path d="M0,0 Q50,0 100,100 Q80,20 0,0" fill="currentColor" stroke="var(--color-mendi-dark)" strokeWidth="8" />
      </svg>
    </motion.div>
  );
}
