"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface RecipeCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  title: string;
  imageSrc: string;
  difficulty?: "Easy" | "Medium" | "Hard";
  time?: string;
  className?: string;
}

export const RecipeCard = React.forwardRef<HTMLDivElement, RecipeCardProps>(
  ({ title, imageSrc, difficulty = "Easy", time = "5 MINS", className, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.02, rotate: 1 }}
        className={cn(
          "relative group overflow-hidden rounded-[var(--radius-3xl)] bg-black/5 aspect-[3/4] cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.12)]",
          className
        )}
        {...props}
      >
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-xs font-sans font-bold uppercase tracking-wider flex items-center gap-1">
            <span className={cn(
              "w-2 h-2 rounded-full",
              difficulty === "Easy" ? "bg-[var(--color-mendi-lime)]" :
              difficulty === "Medium" ? "bg-[var(--color-mendi-amber)]" :
              "bg-[var(--color-mendi-coral)]"
            )} />
            {difficulty}
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="font-bebas text-3xl md:text-4xl leading-none mb-2 drop-shadow-md">{title}</h3>
          <div className="flex items-center gap-2 text-sm font-sans font-semibold drop-shadow-md">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {time}
          </div>
        </div>
      </motion.div>
    );
  }
);
RecipeCard.displayName = "RecipeCard";
