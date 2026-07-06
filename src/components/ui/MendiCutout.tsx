"use client";
import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props extends HTMLMotionProps<"div"> {
  pose?: "pointing" | "laughing" | "drinking" | "presenting";
  altText?: string;
}
export function MendiCutout({ pose = "pointing", className, altText, ...props }: Props) {
  const poseImages = {
    pointing: "https://images.unsplash.com/photo-1570158268183-d296b2892211?auto=format&fit=crop&q=80",
    laughing: "https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80",
    drinking: "https://images.unsplash.com/photo-1572915467972-7ebc52119159?auto=format&fit=crop&q=80",
    presenting: "https://images.unsplash.com/photo-1583864697784-a0efc8379f70?auto=format&fit=crop&q=80",
  };

  return (
    <motion.div 
      className={cn("relative z-40 drop-shadow-[0_15px_15px_rgba(0,0,0,0.3)] cursor-grab active:cursor-grabbing", className)}
      drag
      dragConstraints={{ left: -30, right: 30, top: -30, bottom: 30 }}
      {...props}
    >
      <div className="w-[300px] md:w-[400px] h-[400px] md:h-[500px] relative overflow-hidden rounded-t-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)] border-4 border-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poseImages[pose]} alt={altText || `Mendi ${pose}`} className="w-full h-full object-cover" />
      </div>
    </motion.div>
  );
}
