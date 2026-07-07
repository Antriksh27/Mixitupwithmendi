"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { motion } from "framer-motion";
import { VideoModal } from "@/components/ui/VideoModal";
import { StickyNote } from "@/components/ui/StickyNote";
import { Tape } from "@/components/ui/Tape";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { FloatingDecoration } from "@/components/ui/FloatingDecoration";
import { cn } from "@/lib/utils";

const podcasts = [
  { name: "Riya Upreti", videoId: "usLzgwFPZPE", time: "1H 45M", rot: "-rotate-2" },
  { name: "RealHit", videoId: "0BgCnDaLW6Q", time: "52 MINS", rot: "rotate-3 mt-8 md:mt-12" },
  { name: "Dostcast", videoId: "DuH6LhREKTQ", time: "2H 10M", rot: "rotate-1 mt-4 md:mt-0" },
  { name: "Untriggered with AminJaz", videoId: "hHy8Ba1SdBI", time: "45 MINS", rot: "-rotate-3 mt-12 md:mt-16" },
];

export function PodcastsSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <SectionWrapper mood="dark-wood" className="py-32 relative border-t-[16px] border-black/20 overflow-hidden">
      
      {/* Fun background elements */}
      <FloatingDecoration speed="slow" className="absolute top-20 left-10 opacity-20">
        <span className="text-8xl">🎙️</span>
      </FloatingDecoration>
      <FloatingDecoration speed="normal" className="absolute bottom-40 right-10 opacity-20">
        <span className="text-8xl">🎧</span>
      </FloatingDecoration>

      <div className="relative z-10 text-center mb-24 mt-10">
        <StickyNote color="pink" className="absolute -top-12 right-4 md:right-32 rotate-12 z-20 shadow-xl hidden md:block">
          Mendi on the mic! 🎙️
        </StickyNote>
        
        <div className="inline-block relative">
          <Tape className="-top-6 left-1/2 -translate-x-1/2 w-32 h-10 rotate-2 z-20" />
          <AnimatedHeadline text="HEAR ME TALK" className="text-5xl sm:text-6xl md:text-8xl text-[var(--color-mendi-cream)] drop-shadow-[4px_4px_0_rgba(0,0,0,0.5)] relative z-10" />
        </div>
        
        <StoryConnector type="arrow" note="Listen up" className="hidden md:block absolute top-10 left-1/4 -rotate-12" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl mx-auto px-4">
        {podcasts.map((pod, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
            onClick={() => setActiveVideo(pod.videoId)}
            className={cn(
              "group relative rounded-md overflow-hidden aspect-video shadow-[8px_12px_20px_rgba(0,0,0,0.4)] cursor-pointer bg-white p-3 border border-white/20 transition-transform duration-500",
              pod.rot
            )}
          >
            <Tape className="-top-3 left-1/2 -translate-x-1/2 w-20 h-6 -rotate-2 z-20" />
            
            <div className="relative w-full h-full rounded-sm overflow-hidden bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${pod.videoId}/maxresdefault.jpg`} alt={pod.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700 grayscale group-hover:grayscale-0" />
              
              <div className="absolute inset-0 flex flex-col justify-between p-4 md:p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                <div className="self-end bg-[var(--color-mendi-lime)] text-[var(--color-mendi-dark)] px-3 py-1 rounded-sm shadow-md font-sans font-bold text-xs -rotate-3 border border-black/10">
                  {pod.time}
                </div>
                
                <div>
                  {/* Play Button */}
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-[var(--color-mendi-coral)] rounded-full flex items-center justify-center text-white border-2 border-white shadow-lg mb-3 group-hover:scale-110 transition-transform rotate-3 group-hover:rotate-0">
                    <svg className="w-5 h-5 md:w-6 md:h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  <h3 className="font-bebas text-2xl sm:text-3xl text-white drop-shadow-md group-hover:text-[var(--color-mendi-cream)] transition-colors">{pod.name}</h3>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 border-t-2 border-dashed border-white/20 pt-12 flex flex-wrap justify-center gap-8 md:gap-16 relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[var(--color-mendi-dark)] px-6 py-2 rounded-full border border-white/10 text-white/50 font-sans text-xs tracking-widest uppercase">
          As seen on
        </div>
        {["RIYA UPRETI", "REALHIT", "DOSTCAST", "UNTRIGGERED"].map((name, i) => (
          <div key={i} className="font-bebas text-3xl md:text-5xl text-white opacity-40 hover:opacity-100 hover:scale-110 hover:-rotate-2 transition-all duration-300 cursor-default">
            {name}
          </div>
        ))}
      </div>

      <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </SectionWrapper>
  );
}

