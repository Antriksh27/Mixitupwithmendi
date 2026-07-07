"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { Button } from "@/components/ui/Button";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { Tape } from "@/components/ui/Tape";
import { motion } from "framer-motion";
import { VideoModal } from "@/components/ui/VideoModal";

const products = [
  { name: "MENDI X BEER", desc: "Crisp. Clean. Perfectly balanced.", color: "bg-[var(--color-mendi-cream)]", btn: "bg-[var(--color-mendi-dark)] text-white", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&q=80" },
  { name: "MENDI X WHISKEY", desc: "Smooth. Bold. Made to mix.", color: "bg-[var(--color-mendi-coral)]", btn: "bg-white text-[var(--color-mendi-dark)]", status: "SOLD OUT", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80" },
  { name: "NISAKI GIN", desc: "Yuzu zest. Japanese soul.", color: "bg-[var(--color-mendi-turquoise)]", btn: "bg-white text-[var(--color-mendi-dark)]", status: "AVAILABLE", img: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80" },
];

export function ProductShelf() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <SectionWrapper mood="amber" className="py-40 relative">
      <StoryConnector type="tape" className="-top-8 left-1/4 w-48 h-16 rotate-12" />
      <StoryConnector type="arrow" note="The good stuff" className="-top-20 right-10 -scale-x-100" />
      
      <div className="flex flex-col md:flex-row gap-16 md:gap-24 relative z-10 max-w-7xl mx-auto">
        
        {/* Left Side: Text and Cutout */}
        <div className="w-full md:w-1/3 relative z-30">
          <div className="relative z-20 -ml-0 md:-ml-8 lg:-ml-16">
            <AnimatedHeadline text="THE CREATOR DROP" className="text-[4rem] sm:text-[5rem] md:text-[7rem] leading-none text-[var(--color-mendi-dark)]" />
            <p className="font-caveat text-3xl sm:text-4xl mt-6 text-white drop-shadow-md -rotate-2">
              Meri apni bottles. Apke liye. Cheers!
            </p>
            <div className="mt-8 animate-[bounce-gentle_4s_infinite]">
              <Button variant="primary" className="bg-[var(--color-mendi-dark)] text-[var(--color-mendi-cream)] shadow-[6px_8px_0_var(--color-mendi-cream)] border-2 border-[var(--color-mendi-dark)] text-xl py-6 px-10">
                Shop The Drop →
              </Button>
            </div>
          </div>
          
          <div className="absolute top-10 -right-24 md:-right-32 -z-10 pointer-events-none md:pointer-events-auto">
            <div 
              onClick={() => setActiveVideo("ETu_1e6dAyQ")}
              className="w-[200px] md:w-[250px] aspect-[9/16] rounded-[var(--radius-xl)] shadow-[10px_20px_40px_rgba(0,0,0,0.4)] overflow-hidden cursor-pointer border-[8px] border-white -rotate-6 hover:scale-105 hover:-rotate-3 transition-transform relative group bg-black"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://i.ytimg.com/vi/ETu_1e6dAyQ/hqdefault.jpg" className="w-full h-full object-cover group-hover:opacity-60 transition-opacity" alt="Watch Reel" />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-16 h-16 bg-[var(--color-mendi-coral)] rounded-full flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Shelves */}
        <div className="w-full md:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 md:mt-0 pl-0 md:pl-8 lg:pl-16">
          {products.map((p, i) => (
            <motion.div
              key={i}
              whileHover="hover"
              className={`p-6 rounded-md shadow-[5px_20px_40px_rgba(0,0,0,0.15)] relative overflow-hidden flex flex-col justify-between border-4 border-black/5 ${p.color}`}
            >
              <Tape className="-top-2 left-1/2 -translate-x-1/2 w-16 h-6 rotate-2" />
              
              {/* Bottle Photo */}
              <motion.div 
                variants={{ hover: { y: -15, rotate: i % 2 === 0 ? 5 : -5, transition: { type: "spring", bounce: 0.6 } } }}
                className="w-full aspect-[1/2] mx-auto rounded-t-full rounded-b-md border-4 border-white/80 mb-8 relative mt-4 shadow-xl overflow-hidden bg-black"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={p.name} className="w-full h-full object-cover opacity-90 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-8">
                  <div className="font-bebas text-2xl text-white tracking-wider drop-shadow-md">{p.name}</div>
                </div>
              </motion.div>

              <div className="relative">
                <h4 className="font-bebas text-3xl mb-1 text-[var(--color-mendi-dark)]">{p.name}</h4>
                <p className="font-sans font-bold text-xs mb-6 text-[var(--color-mendi-dark)]/70 uppercase tracking-widest">{p.desc}</p>
                
                {p.status === "SOLD OUT" ? (
                  <div className="absolute -top-10 -right-4 font-caveat text-4xl text-red-600 -rotate-12 bg-[#FFF985] px-3 py-1 rounded-sm shadow-xl border border-black/20 z-20">
                    SOLD OUT!
                  </div>
                ) : (
                  <button className={`w-full py-4 rounded-full font-sans font-black uppercase text-sm tracking-widest transition-transform hover:scale-105 shadow-[4px_4px_0_rgba(0,0,0,0.2)] ${p.btn}`}>
                    Grab One
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </SectionWrapper>
  );
}
