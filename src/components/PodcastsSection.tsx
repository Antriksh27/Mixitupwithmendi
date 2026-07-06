"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { motion } from "framer-motion";

import { useState } from "react";
import { VideoModal } from "@/components/ui/VideoModal";

const podcasts = [
  { name: "Riya Upreti", videoId: "usLzgwFPZPE", time: "1H 45M" },
  { name: "RealHit", videoId: "0BgCnDaLW6Q", time: "52 MINS" },
  { name: "Dostcast", videoId: "DuH6LhREKTQ", time: "2H 10M" },
  { name: "Untriggered with AminJaz", videoId: "hHy8Ba1SdBI", time: "45 MINS" },
];

export function PodcastsSection() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <SectionWrapper mood="dark-wood" className="py-32 border-t-[16px] border-black/20">
      <AnimatedHeadline text="HEAR ME TALK" className="text-5xl sm:text-6xl md:text-8xl mb-16 text-center text-[var(--color-mendi-cream)]" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {podcasts.map((pod, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10 }}
            onClick={() => setActiveVideo(pod.videoId)}
            className="group relative rounded-2xl overflow-hidden aspect-video shadow-2xl cursor-pointer bg-black"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${pod.videoId}/maxresdefault.jpg`} alt={pod.name} className="w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700" />
            
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <div className="self-end bg-[var(--color-mendi-lime)] text-[var(--color-mendi-dark)] px-3 py-1 rounded-full font-sans font-bold text-xs">
                {pod.time}
              </div>
              
              <div>
                {/* Play Button */}
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border-2 border-white/50 mb-4 group-hover:scale-110 group-hover:bg-[var(--color-mendi-coral)] group-hover:border-transparent transition-all">
                  <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
                <h3 className="font-bebas text-2xl sm:text-3xl text-white drop-shadow-md group-hover:text-[var(--color-mendi-cream)] transition-colors">{pod.name}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 border-t border-white/10 pt-10 flex flex-wrap justify-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
        <div className="font-bebas text-4xl text-white">RIYA UPRETI</div>
        <div className="font-bebas text-4xl text-white">REALHIT</div>
        <div className="font-bebas text-4xl text-white">DOSTCAST</div>
        <div className="font-bebas text-4xl text-white">UNTRIGGERED</div>
      </div>

      <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </SectionWrapper>
  );
}
