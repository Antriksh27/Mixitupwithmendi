"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { Button } from "@/components/ui/Button";
import { StickyNote } from "@/components/ui/StickyNote";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { CoffeeRing } from "@/components/ui/ScrapbookArtifacts";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

type Mood = { id: string; label: string; color: string; desc: string; labelName?: string; };

const moods: Mood[] = [
  { id: "chill", label: "🍺 Chill", color: "turquoise", desc: "For those lazy afternoons." },
  { id: "party", label: "🔥 Party", color: "coral", desc: "Energy levels max out." },
  { id: "date", label: "❤️ Date", color: "lime", desc: "Keep it smooth and impressive." },
  { id: "rain", label: "dark-wood", color: "dark-wood", desc: "Warm and cozy vibes.", labelName: "🌧 Rain" },
  { id: "hangover", label: "😵 Hangover", color: "amber", desc: "You need a cure." },
];

export function MoodSelector() {
  const [activeMood, setActiveMood] = useState<Mood>(moods[0]);

  return (
    <SectionWrapper mood={activeMood.color as "turquoise" | "coral" | "lime" | "dark-wood" | "amber"} className="min-h-[80vh] flex flex-col justify-center transition-colors duration-1000 relative">
      
      <StoryConnector type="tape" className="top-0 right-1/4" />
      
      <div className="flex flex-col lg:flex-row gap-16 items-center relative z-20">
        {/* Left Side: Text and Selection */}
        <div className="w-full lg:w-1/2 relative">
          <StickyNote color="yellow" className="absolute -top-16 -left-4 -rotate-3 z-20 shadow-xl">
            Vibe check!
          </StickyNote>
          
          <AnimatedHeadline text="WHAT'S THE MOOD?" className="text-5xl sm:text-[4rem] md:text-[6rem] lg:text-[8rem] mb-8 leading-none" />
          
          <div className="flex flex-wrap gap-3 md:gap-4 mt-8 relative z-10 justify-start">
            {moods.map((mood, i) => (
              <motion.button
                key={mood.id}
                onClick={() => setActiveMood(mood)}
                whileHover={{ scale: 1.05, rotate: i % 2 === 0 ? 5 : -5, zIndex: 30 }}
                whileTap={{ scale: 0.95 }}
                initial={{ rotate: i % 2 === 0 ? -3 : 2, x: i % 2 === 0 ? -4 : 4, y: i % 3 === 0 ? 4 : -4 }}
                animate={{ 
                  scale: activeMood.id === mood.id ? 1.1 : 1,
                  rotate: activeMood.id === mood.id ? 0 : (i % 2 === 0 ? -3 : 2),
                  x: activeMood.id === mood.id ? 0 : (i % 2 === 0 ? -6 : 6),
                  y: activeMood.id === mood.id ? 0 : (i % 3 === 0 ? 6 : -4),
                  zIndex: activeMood.id === mood.id ? 20 : 10,
                  boxShadow: activeMood.id === mood.id ? "6px_8px_0_rgba(0,0,0,0.3)" : `${3 + (i % 2)}px ${5 + (i % 3)}px 0 rgba(0,0,0,0.15)`
                }}
                className={cn(
                  "px-6 py-4 md:px-8 md:py-6 rounded-md font-caveat font-bold text-2xl sm:text-3xl md:text-4xl border-2 transition-colors cursor-grab active:cursor-grabbing relative",
                  activeMood.id === mood.id 
                    ? "bg-[var(--color-mendi-dark)] text-[var(--color-mendi-cream)] border-[var(--color-mendi-dark)]" 
                    : "bg-[#FFF985] text-gray-800 border-black/5 hover:border-black/20"
                )}
              >
                {mood.labelName || mood.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Right Side: Dynamic Content Reveal (Scrapbook Card) */}
        <div className="w-full lg:w-1/2 min-h-[400px] flex items-center justify-center relative">
          <CoffeeRing className="-bottom-10 -right-10" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMood.id}
              initial={{ opacity: 0, y: 40, rotate: -10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotate: 2, scale: 1 }}
              exit={{ opacity: 0, y: -40, rotate: 10, scale: 0.9 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
              className="bg-[#F4EFE6] p-10 md:p-14 rounded-sm shadow-[2px_15px_30px_rgba(0,0,0,0.25)] border-4 border-white rotate-human-2 w-full max-w-md text-center relative"
              style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/notebook.png")' }}
            >
              {/* Tape */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-10 bg-white/60 backdrop-blur-sm -rotate-2 shadow-sm border border-gray-200/50 mix-blend-normal z-20 before:content-[''] before:absolute before:inset-0 before:bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.08%22/%3E%3C/svg%3E')] before:pointer-events-none"></div>

              <div className="text-6xl sm:text-7xl mb-8 animate-[wobble_3s_ease-in-out_infinite] inline-block drop-shadow-lg">
                {(moods.find(m => m.id === activeMood.id)?.labelName || activeMood.label).split(" ")[0]}
              </div>
              <h3 className="font-caveat text-4xl sm:text-5xl mb-4 text-[var(--color-mendi-dark)] -rotate-2">{activeMood.desc}</h3>
              <p className="font-sans text-lg sm:text-xl font-bold text-gray-700 mb-10 max-w-xs mx-auto">
                I have exactly what you need. Let&apos;s mix it up!
              </p>
              
              {/* Primary CTA button replacing the strikethrough joke */}
              <Button size="lg" variant="primary" className="shadow-[4px_6px_0_var(--color-mendi-dark)] animate-[bounce-gentle_3s_infinite] rotate-[-2deg] mt-4">
                Explore Recipes
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
