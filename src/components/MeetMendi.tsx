"use client";

import React from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { StickyNote } from "@/components/ui/StickyNote";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { Tape } from "@/components/ui/Tape";
import Image from "next/image";

export function MeetMendi() {
  return (
    <SectionWrapper mood="torn-paper" className="py-32 relative">
      <StoryConnector type="tape" className="-top-4 right-[30%] w-64 h-24" />
      <div className="absolute inset-0 opacity-40 mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cork-board.png")' }}></div>
      
      <div className="flex flex-col md:flex-row items-center justify-center gap-16 relative z-10 max-w-6xl mx-auto">
        
        {/* Left Side: Scrapbook Timeline / Collage */}
        <div className="w-full md:w-1/2 relative min-h-[600px] flex items-center justify-center">
          
          {/* Main Polaroid */}
          <div className="absolute z-20 hover:z-50 transition-transform duration-300 hover:scale-105 cursor-grab active:cursor-grabbing">
            <div className="relative bg-white p-4 pb-16 shadow-[2px_15px_30px_rgba(0,0,0,0.3)] rotate-human-minus-2 rounded-sm w-[300px]">
              <Tape className="-top-4 left-1/2 -translate-x-1/2 w-32 h-10 rotate-3" />
              <div className="relative aspect-square w-full bg-gray-200">
                <Image 
                  src="/images.jpg" 
                  alt="Mendi laughing" 
                  fill 
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="absolute bottom-4 left-0 w-full text-center font-caveat text-2xl sm:text-3xl text-gray-800">
                Who let this guy in?
              </div>
            </div>
          </div>

          {/* Background Artifact 1: Receipt */}
          <div className="absolute top-10 left-0 z-30 rotate-human-3 opacity-90 shadow-md bg-yellow-50 p-4 border-l-4 border-dashed border-gray-300 w-48 text-center font-mono text-sm text-gray-600">
            <Tape className="-top-2 left-4 w-16 h-6 -rotate-6" />
            <div className="border-b border-dashed border-gray-400 pb-2 mb-2 font-bold">BAR TAB</div>
            <div>3x Shots ... $0</div>
            <div>Vibes ... Priceless</div>
            <div className="mt-4 pt-2 border-t border-dashed border-gray-400">Total: 100% Fun</div>
          </div>

          {/* Background Artifact 2: Childhood Polaroid */}
          <div className="absolute bottom-10 -right-12 z-30 rotate-human-2 shadow-[2px_10px_20px_rgba(0,0,0,0.2)] bg-white p-3 pb-10 rounded-sm w-48">
            <Tape className="-top-3 right-4 w-20 h-8 rotate-12" />
            <div className="w-full aspect-square bg-blue-100 flex items-center justify-center text-blue-800 font-sans font-bold text-xs">
              [BABY MENDI PHOTO]
            </div>
            <div className="absolute bottom-2 left-0 w-full text-center font-caveat text-xl text-gray-800">
              Circa 1999
            </div>
          </div>

        </div>

        {/* Right Side: Bio with Scribbles */}
        <div className="w-full md:w-1/2 relative">
          <AnimatedHeadline text="MEET MENDI" className="text-6xl sm:text-[5rem] md:text-[7rem] mb-8 text-[var(--color-mendi-dark)]" />
          
          <div className="font-sans text-lg sm:text-xl leading-relaxed space-y-8 text-gray-800 font-medium max-w-lg relative bg-[#F4EFE6] p-6 sm:p-8 md:p-10 shadow-xl border-2 border-black/5 rotate-human-1">
            <Tape className="-top-4 -right-4 w-24 h-10 -rotate-12" />
            
            <p className="relative">
              Not a <span className="line-through decoration-red-500 decoration-2">luxury</span> bartender. Just India&apos;s favorite backyard mixologist. 
            </p>
            <p>
              I started mixing drinks because I was tired of snobby cocktail bars making everyone feel like they needed a degree to order a drink.
            </p>
            <p className="relative z-10">
              My philosophy? If you can stir a cup of chai, you can make a damn good cocktail. No fancy equipment. No unpronounceable ingredients. Just good vibes.
            </p>
            
            <StickyNote color="blue" className="absolute -bottom-16 -right-10 md:-right-20 rotate-12 shadow-2xl scale-90">
              And maybe a little extra lime 🍋
            </StickyNote>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
