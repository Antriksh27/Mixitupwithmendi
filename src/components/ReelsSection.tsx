"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { VideoModal } from "@/components/ui/VideoModal";

const reels = [
  { id: 1, views: "1.2M", rotation: "rotate-human-1", videoId: "ETu_1e6dAyQ", title: "The ultimate party starter hack 🍹" },
  { id: 2, views: "850K", rotation: "rotate-human-minus-2", videoId: "blwaDCqbUvU", title: "Wait till the end for the secret ingredient... 🤫" },
  { id: 3, views: "2.1M", rotation: "rotate-human-2", videoId: "ZGGXPAMpCPQ", title: "How to batch cocktails for 20 people in 5 mins" },
  { id: 4, views: "450K", rotation: "rotate-human-minus-1", videoId: "c7Bv73IL4ZE", title: "My go-to summer refresher 🍋" },
  { id: 5, views: "3.4M", rotation: "rotate-human-3", videoId: "2RqAvMm8f_c", title: "You've been making Margaritas WRONG 🤯" },
  { id: 6, views: "920K", rotation: "rotate-human-minus-3", videoId: "ISxaDMQdnB8", title: "The only glass you'll ever need" },
];

export function ReelsSection() {
  const [activeVideo, setActiveVideo] = React.useState<string | null>(null);

  return (
    <SectionWrapper mood="white" className="py-32 overflow-visible">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <AnimatedHeadline text="DEKH LO PEHLE" className="text-5xl sm:text-6xl md:text-8xl text-[var(--color-mendi-dark)]" />
          <p className="font-sans font-bold text-lg sm:text-xl text-gray-500 mt-4">Millions of views. Zero hangovers (guaranteed*).</p>
        </div>
        <button className="font-bebas text-2xl sm:text-3xl text-[var(--color-mendi-coral)] underline decoration-wavy underline-offset-4 hover:text-[var(--color-mendi-dark)] transition-colors">
          Follow @mixitupwithmendi →
        </button>
      </div>

      <div className="flex overflow-x-auto pb-16 pt-8 -mx-6 px-6 md:-mx-12 md:px-12 lg:-mx-24 lg:px-24 snap-x snap-mandatory hide-scrollbar gap-8">
        {reels.map((reel, index) => (
          <motion.div
            key={reel.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: index * 0.1, type: "spring" }}
            whileHover={{ y: -10, scale: 1.02 }}
            onClick={() => setActiveVideo(reel.videoId)}
            className={cn(
              "shrink-0 w-[280px] md:w-[320px] aspect-[9/16] rounded-[var(--radius-3xl)] relative overflow-hidden shadow-2xl snap-center cursor-pointer border-8 border-white",
              reel.rotation
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={`https://i.ytimg.com/vi/${reel.videoId}/hqdefault.jpg`}
              alt="Reel thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white font-sans font-bold text-sm flex items-center gap-1">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              {reel.views}
            </div>

            <div className="absolute bottom-6 left-6 right-6 text-white font-sans font-semibold text-lg line-clamp-2">
              {reel.title}
            </div>
          </motion.div>
        ))}
      </div>

      <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </SectionWrapper>
  );
}
