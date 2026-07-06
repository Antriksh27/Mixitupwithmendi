"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { CoffeeRing } from "@/components/ui/ScrapbookArtifacts";
import { Tape } from "@/components/ui/Tape";

export function Newsletter() {
  return (
    <SectionWrapper mood="yellow" className="py-40 relative flex flex-col items-center justify-center text-center overflow-hidden">
      <StoryConnector type="spill" className="-top-32 right-1/4 scale-150" />
      <CoffeeRing className="top-20 left-20" />
      <Tape className="-top-10 left-1/2 -translate-x-1/2 w-48 h-16 rotate-3" />

      <div className="max-w-4xl relative z-10 w-full px-4">
        <AnimatedHeadline text="JOIN THE PARTY" className="text-6xl sm:text-[6rem] md:text-[9rem] leading-none text-[var(--color-mendi-dark)] drop-shadow-[4px_6px_0_rgba(0,0,0,0.1)] rotate-human-minus-1" />
        
        <p className="font-caveat text-3xl sm:text-4xl md:text-5xl mt-8 mb-12 text-[var(--color-mendi-dark)] rotate-human-2">
          Weekly recipes. Zero spam. Probably some bad jokes.
        </p>

        <form className="relative max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 rotate-human-1">
          <div className="absolute -inset-2 bg-white/40 blur-xl rounded-full z-0 pointer-events-none"></div>
          <input 
            type="email" 
            placeholder="enter your email..." 
            className="flex-1 px-8 py-6 rounded-full font-sans text-xl border-4 border-[var(--color-mendi-dark)] shadow-[6px_8px_0_var(--color-mendi-dark)] bg-[#F4EFE6] focus:outline-none focus:ring-4 focus:ring-[var(--color-mendi-coral)]/50 relative z-10 placeholder:text-gray-400 placeholder:font-caveat placeholder:text-3xl"
            required
          />
          <button 
            type="submit" 
            className="px-8 sm:px-10 py-4 sm:py-6 rounded-full font-bebas text-3xl sm:text-4xl tracking-widest bg-[var(--color-mendi-coral)] text-white border-4 border-[var(--color-mendi-dark)] shadow-[6px_8px_0_var(--color-mendi-dark)] hover:scale-105 active:scale-95 hover:shadow-[4px_4px_0_var(--color-mendi-dark)] hover:translate-y-1 transition-all relative z-10"
          >
            I&apos;M IN
          </button>
        </form>
      </div>

      <StoryConnector type="arrow" className="-bottom-8 md:-bottom-2 right-[10%] md:right-[25%] rotate-45" />
    </SectionWrapper>
  );
}
