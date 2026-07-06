"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Tape } from "./Tape";

interface Props {
  type: "arrow" | "lemon" | "tape" | "spill";
  className?: string;
  note?: string;
}

export function StoryConnector({ type, className, note }: Props) {
  return (
    <div className={cn("absolute z-50 pointer-events-none", className)}>
      {type === "arrow" && (
        <motion.div initial={{ opacity: 0, pathLength: 0 }} whileInView={{ opacity: 1, pathLength: 1 }} viewport={{ once: true }} className="relative">
          <svg className="w-48 h-64 text-[var(--color-mendi-dark)] opacity-60" viewBox="0 0 100 200" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50,0 Q100,100 20,200" strokeDasharray="10 15" />
            <path d="M40,190 L20,200 L10,170" />
          </svg>
        </motion.div>
      )}
      
      {type === "lemon" && (
        <motion.div 
          initial={{ y: -100, rotate: -45 }} 
          whileInView={{ y: 250, rotate: 360 }} 
          viewport={{ once: true }}
          transition={{ duration: 2.5, type: "spring", bounce: 0.6 }}
          className="text-[6rem] drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)]"
        >
          🍋
        </motion.div>
      )}

      {type === "tape" && <Tape className="w-64 h-16 -rotate-6" />}
      
      {type === "spill" && (
        <div className="relative">
          <div className="w-[300px] h-[200px] bg-[var(--color-mendi-coral)] opacity-30 blur-3xl rounded-full mix-blend-multiply"></div>
          {note && <div className="absolute inset-0 flex items-center justify-center font-caveat text-3xl text-[var(--color-mendi-dark)] opacity-70 -rotate-12">{note}</div>}
        </div>
      )}
    </div>
  );
}
