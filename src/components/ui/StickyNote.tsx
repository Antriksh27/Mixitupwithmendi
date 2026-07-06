"use client";

import React, { useMemo } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface StickyNoteProps extends HTMLMotionProps<"div"> {
  color?: "yellow" | "pink" | "blue" | "green";
  children: React.ReactNode;
}

export const StickyNote = React.forwardRef<HTMLDivElement, StickyNoteProps>(
  ({ color = "yellow", className, children, ...props }, ref) => {
    // Ensure consistent pseudo-random rotation on mount
    const rotation = useMemo(() => Math.random() * 8 - 4, []);

    const colors = {
      yellow: "bg-[#FFF985] text-gray-800",
      pink: "bg-[var(--color-mendi-coral)] text-white",
      blue: "bg-[var(--color-mendi-turquoise)] text-gray-900",
      green: "bg-[var(--color-mendi-lime)] text-gray-900",
    };

    return (
      <motion.div
        ref={ref}
        initial={{ rotate: rotation, scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1, transition: { type: "spring", bounce: 0.5 } }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ scale: 1.05, rotate: rotation + 2, zIndex: 10 }}
        className={cn(
          "inline-block px-6 py-4 font-caveat text-2xl shadow-[2px_6px_15px_rgba(0,0,0,0.15)] rounded-sm cursor-grab active:cursor-grabbing",
          colors[color],
          className
        )}
        style={{ rotate: `${rotation}deg` }}
        drag
        dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
        {...props}
      >
        {/* Tape detail */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-5 bg-white/40 backdrop-blur-sm shadow-sm -rotate-2 mix-blend-overlay"></div>
        {children}
      </motion.div>
    );
  }
);

StickyNote.displayName = "StickyNote";
