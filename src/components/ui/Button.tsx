"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-sans font-bold rounded-full overflow-hidden transition-colors outline-none focus-visible:ring-4 focus-visible:ring-mendi-lime/50";

    const variants = {
      primary: "bg-[var(--color-mendi-coral)] text-white hover:bg-[var(--color-mendi-dark)]",
      secondary: "bg-[var(--color-mendi-amber)] text-[var(--color-mendi-dark)] hover:bg-[var(--color-mendi-lime)]",
      outline:
        "border-2 border-[var(--color-mendi-dark)] text-[var(--color-mendi-dark)] hover:bg-[var(--color-mendi-dark)] hover:text-[var(--color-mendi-cream)]",
      ghost: "text-[var(--color-mendi-dark)] hover:bg-black/5",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base uppercase tracking-wider",
      lg: "px-8 py-4 text-lg uppercase tracking-wider",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95, transition: { type: "spring", stiffness: 400, damping: 10 } }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
