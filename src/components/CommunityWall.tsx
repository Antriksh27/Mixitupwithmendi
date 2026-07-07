"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { StickyNote } from "@/components/ui/StickyNote";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { ScribbleCircle } from "@/components/ui/ScrapbookArtifacts";
import { Tape } from "@/components/ui/Tape";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const polaroids = [
  { img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600", text: "Made this for my wife! 🍹", rot: "rotate-human-minus-3", x: "md:-ml-24", y: "md:mt-12", scribble: true },
  { img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600", text: "Party hit 🔥", rot: "rotate-human-2", x: "md:-mt-10", y: "md:ml-12", rating: "10/10" },
  { img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&q=80&w=600", text: "Better than the bar down the street.", rot: "rotate-human-1", x: "md:-mt-32", y: "md:ml-24" },
];

export function CommunityWall() {
  return (
    <SectionWrapper mood="coral" className="py-40 relative">
      <div className="text-center mb-32 relative z-10">
        <StickyNote color="blue" className="absolute -top-8 right-10 md:right-1/4 rotate-12 z-20 shadow-2xl">
          You guys are crazy!
        </StickyNote>
        <AnimatedHeadline text="THE WALL OF FAME" className="text-5xl sm:text-[5rem] md:text-[8rem] justify-center text-[var(--color-mendi-cream)] drop-shadow-[4px_6px_0_rgba(0,0,0,0.2)]" />
        <p className="font-sans text-xl sm:text-2xl mt-4 font-bold text-white/90">Drinks made by you, judged gently by me.</p>
        <StoryConnector type="arrow" note="Look at you guys!" className="-bottom-40 left-[10%] md:left-[20%] -rotate-12 scale-x-[-1]" />
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center gap-16 md:gap-0 px-4 min-h-[600px] relative z-20">
        {polaroids.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
            drag
            dragConstraints={{ left: -50, right: 50, top: -50, bottom: 50 }}
            className={cn(
              "bg-white p-5 pb-16 rounded-sm shadow-[5px_20px_40px_rgba(0,0,0,0.3)] w-72 md:w-80 shrink-0 cursor-grab active:cursor-grabbing relative transition-transform duration-300",
              p.rot,
              p.x,
              p.y
            )}
          >
            {/* Tape */}
            <Tape className="-top-4 left-1/2 -translate-x-1/2 w-20 h-8 rotate-3" />
            
            <div className="w-full aspect-square bg-gray-200 mb-6 overflow-hidden relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.img} alt="Community drink" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
            
            <p className="font-caveat text-3xl text-center text-gray-800 leading-tight">{p.text}</p>
            
            {p.scribble && (
              <ScribbleCircle className="w-32 h-32 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 text-red-500 opacity-80 scale-150" />
            )}
            
            {p.rating && (
              <div className="absolute -bottom-6 -right-6 font-caveat text-6xl text-[var(--color-mendi-dark)] -rotate-12 bg-[#FFF985] px-4 py-2 rounded-sm shadow-md border border-black/10">
                {p.rating}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
