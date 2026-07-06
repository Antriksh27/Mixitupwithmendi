"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { RecipeCard } from "@/components/ui/RecipeCard";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { SpeechBubble } from "@/components/ui/SpeechBubble";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { CoffeeRing, ScribbleCircle } from "@/components/ui/ScrapbookArtifacts";
import { VideoModal } from "@/components/ui/VideoModal";

export function FeaturedDrinks() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <SectionWrapper mood="cream" className="py-32 relative">
      <StoryConnector type="arrow" note="Try these first!" className="-top-32 left-1/2" />
      <CoffeeRing className="top-20 left-10" />

      <AnimatedHeadline text="RECIPES THAT HIT DIFFERENT" className="text-5xl sm:text-[4rem] md:text-[6rem] lg:text-[8rem] mb-16 text-center text-[var(--color-mendi-dark)] max-w-5xl mx-auto leading-[0.85] z-10 relative" />
      
      {/* True Collage Layout */}
      <div className="relative w-full max-w-6xl mx-auto h-auto md:h-[1200px] flex flex-col md:block gap-12 md:gap-0 mt-12 md:mt-24">
        
        {/* Card 1: Standard Recipe (Honey Lime) - Top Right */}
        <div className="md:absolute md:top-[2%] md:right-[2%] w-full md:w-[36%] z-40 hover:z-50 transition-all duration-300 relative group">
          <RecipeCard 
            title="HONEY LIME BREEZE"
            imageSrc="https://i.ytimg.com/vi/jFeR1KRfZnM/hqdefault.jpg"
            difficulty="Easy"
            time="3 MINS"
            onClick={() => setActiveVideo("jFeR1KRfZnM")}
            className="aspect-[4/5] md:rotate-human-minus-2 shadow-[5px_15px_40px_rgba(0,0,0,0.25)] border-[12px] border-white"
          />
          <SpeechBubble tailPos="top-left" className="absolute -bottom-24 md:-bottom-28 -left-12 md:-left-20 z-50">
            Trust me, the honey makes it. 🍯
          </SpeechBubble>
        </div>

        {/* Card 2: A joke/text block - Bottom Left */}
        <div className="md:absolute md:bottom-[2%] md:left-[2%] w-full md:w-[40%] z-10 hover:z-50 transition-all duration-300 relative mt-12 md:mt-0">
          <div className="bg-[var(--color-mendi-amber)] p-10 md:p-14 rounded-sm shadow-[5px_20px_40px_rgba(0,0,0,0.2)] md:rotate-human-3 relative overflow-hidden group border-2 border-black/10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-10 bg-white/50 backdrop-blur-md -rotate-3 mix-blend-overlay shadow-sm z-20"></div>
            <p className="font-caveat text-3xl sm:text-4xl md:text-5xl text-center leading-tight text-[var(--color-mendi-dark)] group-hover:scale-[1.02] transition-transform">
              &quot;I only drink on two occasions: when it&apos;s my birthday, and when it&apos;s not.&quot;
            </p>
          </div>
        </div>

        {/* Card 3: Video/Tall card Placeholder - Center slightly left */}
        <div className="md:absolute md:top-[10%] md:left-[15%] w-full md:w-[30%] z-30 hover:z-50 transition-all duration-300 relative mt-12 md:mt-0">
          <ScribbleCircle className="w-32 h-32 md:w-48 md:h-48 -top-10 -left-10 z-40 rotate-90 opacity-80" />
          <div 
            onClick={() => setActiveVideo("mpP4LKeNtGU")}
            className="relative overflow-hidden aspect-[9/16] shadow-[15px_25px_50px_rgba(0,0,0,0.4)] group cursor-pointer md:rotate-human-minus-1 border-[12px] border-white rounded-sm bg-black"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://i.ytimg.com/vi/mpP4LKeNtGU/hqdefault.jpg" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" alt="Video placeholder"/>
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="w-20 h-20 bg-[var(--color-mendi-coral)] rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
            <div className="absolute top-4 right-4 font-caveat text-2xl sm:text-3xl md:text-4xl text-[var(--color-mendi-lime)] -rotate-12 drop-shadow-md">
              Watch Reel
            </div>
          </div>
        </div>

        {/* Card 4: Standard Recipe - Bottom Right */}
        <div className="md:absolute md:bottom-0 md:right-[2%] w-full md:w-[42%] z-20 hover:z-50 transition-all duration-300 relative mt-12 md:mt-0">
          <CoffeeRing className="w-40 h-40 absolute -top-16 -left-16 z-10 opacity-60" />
          <RecipeCard 
            title="DESI SPICED MOJITO"
            imageSrc="https://i.ytimg.com/vi/C1GZiPNdX7A/hqdefault.jpg"
            difficulty="Medium"
            time="4 MINS"
            onClick={() => setActiveVideo("C1GZiPNdX7A")}
            className="aspect-[4/3] md:rotate-human-2 shadow-[5px_15px_40px_rgba(0,0,0,0.25)] border-[8px] border-white"
          />
        </div>

      </div>

      <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </SectionWrapper>
  );
}
