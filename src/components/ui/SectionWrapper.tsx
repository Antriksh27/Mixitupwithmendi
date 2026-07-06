"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  mood?: "cream" | "turquoise" | "lime" | "torn-paper" | "white" | "coral" | "dark-wood" | "amber" | "yellow";
  children: React.ReactNode;
}

export function SectionWrapper({ mood = "cream", className, children, ...props }: SectionWrapperProps) {
  const moods = {
    cream: "bg-[var(--color-mendi-cream)] text-[var(--color-mendi-dark)]",
    turquoise: "bg-[var(--color-mendi-turquoise)] text-gray-900",
    lime: "bg-[var(--color-mendi-lime)] text-gray-900",
    "torn-paper": "bg-[#F4EFE6] text-[var(--color-mendi-dark)]", 
    white: "bg-white text-[var(--color-mendi-dark)]",
    coral: "bg-[var(--color-mendi-coral)] text-white",
    "dark-wood": "bg-[#3D2C23] text-[var(--color-mendi-cream)]",
    amber: "bg-[var(--color-mendi-amber)] text-[var(--color-mendi-dark)]",
    yellow: "bg-[#FFD166] text-[var(--color-mendi-dark)]",
  };

  return (
    <section className={cn("relative w-full py-24 px-6 md:px-12 lg:px-24 overflow-hidden transition-colors duration-700", moods[mood], className)} {...props}>
      <div className="max-w-7xl mx-auto relative z-10">
        {children}
      </div>
    </section>
  );
}
