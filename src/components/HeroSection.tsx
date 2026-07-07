"use client";

import React, { useEffect, useRef } from "react";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { Button } from "@/components/ui/Button";
import { StickyNote } from "@/components/ui/StickyNote";
import { FloatingDecoration } from "@/components/ui/FloatingDecoration";
import { StoryConnector } from "@/components/ui/StoryConnector";
import { VideoModal } from "@/components/ui/VideoModal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = React.useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      // Desktop animations with pinning
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=150%", 
            scrub: 1,
            pin: true,
            pinSpacing: false,
            anticipatePin: 1,
          },
        });

        // Loose items clear first (0% - 20%)
        tl.to('.loose-item', { opacity: 0, y: -30, scale: 0.9, duration: 0.2, ease: "power2.inOut" }, 0);
        
        // Headline card sweeps left (0% - 30%)
        tl.to('.headline-card', { x: -80, rotation: "-=3", opacity: 0, duration: 0.3, ease: "power2.inOut" }, 0);
        
        // Sticky note drops down (20% - 50%)
        tl.to('.sticky-note-card', { y: 60, rotation: "+=4", opacity: 0, duration: 0.3, ease: "power2.inOut" }, 0.2);
        
        // CTA button shrinks away (40% - 60%)
        tl.to('.cta-block', { scale: 0.8, opacity: 0, duration: 0.2, ease: "power2.inOut" }, 0.4);
        
        // Hero background fades out to reveal the next section sliding up (40% - 80%)
        tl.to('.hero-bg', { opacity: 0, duration: 0.4, ease: "none" }, 0.4);
      });

      // Mobile animations (no pinning)
      mm.add("(max-width: 1023px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top", 
            scrub: 1,
          },
        });
        tl.to('.hero-bg', { opacity: 0, duration: 1, ease: "none" }, 0);
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
    <section ref={sectionRef} className="relative min-h-[100dvh] lg:h-screen w-full overflow-x-clip overflow-y-visible flex items-start lg:items-center">
      <div className="hero-bg absolute inset-0 bg-[var(--color-mendi-cream)] -z-10" />
      <div className="hero-bg texture-overlay -z-10" />

      {/* Spanning connector to next scene */}
      <StoryConnector type="arrow" note="Let's go!" className="loose-item bottom-0 md:bottom-4 left-[10%] rotate-12 z-[100]" />
      <StoryConnector type="lemon" className="loose-item -bottom-16 right-[20%] z-50" />

      <FloatingDecoration speed="slow" className="loose-item top-[15%] left-[8%] z-10">
        <span className="text-6xl inline-block" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.2))" }}>🍋</span>
      </FloatingDecoration>
      <FloatingDecoration speed="normal" className="loose-item top-[30%] right-[30%] z-10">
        <span className="text-4xl inline-block -rotate-45" style={{ filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.2))" }}>🧊</span>
      </FloatingDecoration>

      {/* Main Content Area */}
      <div className="w-full max-w-screen-2xl mx-auto px-6 min-h-full lg:h-full flex flex-col lg:flex-row relative z-10 items-center justify-between pt-40 lg:pt-48 pb-12 gap-8 lg:gap-16">
        
        {/* Text Content Block */}
        <div ref={textContentRef} className="w-full lg:w-[45%] flex flex-col justify-center relative z-20 pointer-events-auto mt-8 lg:mt-0">
          
          <StickyNote color="yellow" className="absolute top-4 sm:top-0 md:-top-4 left-10 sm:left-16 md:left-24 lg:left-32 rotate-human-minus-3 z-30 shadow-2xl">
            Welcome to my bar 😊
          </StickyNote>

          {/* Typography wrapped in a torn paper card */}
          <div className="headline-card relative z-40 w-full bg-[#fdfbf7] p-6 md:p-8 lg:p-10 shadow-[8px_8px_0_rgba(0,0,0,0.15)] border-2 border-gray-200/60 rotate-[-2deg] before:content-[''] before:absolute before:inset-0 before:bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.05%22/%3E%3C/svg%3E')] before:pointer-events-none mt-12 md:mt-0">
            {/* Tape at top left corner */}
            <div className="absolute -top-3 left-6 md:left-10 w-24 h-8 bg-white/50 backdrop-blur-md shadow-sm rotate-[-5deg] z-10 border border-gray-100 mix-blend-overlay" />
            
            {/* Dog-eared bottom-right corner */}
            <div className="absolute -bottom-[2px] -right-[2px] w-10 h-10 md:w-14 md:h-14 pointer-events-none z-20">
              <div className="absolute inset-0 bg-[var(--color-mendi-cream)]" style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }} />
              <div className="absolute inset-0 bg-[#e8e4db] shadow-[-3px_-3px_5px_rgba(0,0,0,0.15)] rounded-tl-lg border-l border-t border-gray-300/50" style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }} />
            </div>

            {/* Leaf sticker anchored to bottom right corner */}
            <div className="absolute -bottom-8 -right-4 md:-bottom-10 md:-right-6 z-50 rotate-[-15deg] pointer-events-none drop-shadow-md">
              <span className="text-5xl md:text-6xl inline-block">🌿</span>
            </div>
            
            <AnimatedHeadline 
              text="COCKTAILS THAT DON'T" 
              className="text-4xl sm:text-5xl md:text-[4rem] lg:text-[4.75rem] xl:text-[5.5rem] leading-[0.85] text-[var(--color-mendi-dark)] drop-shadow-[3px_3px_0_var(--color-mendi-amber)] mix-blend-normal relative z-10" 
            />
            <AnimatedHeadline 
              text="NEED A FLIGHT TO MAKE" 
              className="text-3xl sm:text-4xl md:text-[3.5rem] lg:text-[4rem] xl:text-[4.75rem] leading-[0.85] text-[var(--color-mendi-coral)] mt-2 drop-shadow-[2px_2px_0_rgba(0,0,0,0.1)] relative z-10" 
            />
          </div>
          
          {/* Bottom Stack: Sticky Note then CTA */}
          <div className="w-full flex flex-col items-center md:items-start mt-2 gap-6 relative z-50 px-2 md:px-6">
            
            {/* Sticky Note */}
            <div className="sticky-note-card mt-6 md:-mt-28 relative rotate-[3deg] w-full max-w-xs md:max-w-[20rem] lg:max-w-xs z-50 group self-center md:self-end md:-mr-4 lg:-mr-12 xl:-mr-20">
              {/* Sticky tape */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/60 backdrop-blur-sm shadow-sm rotate-3 z-20 mix-blend-overlay" />
              
              <div className="bg-[#fcf9f2] p-5 md:p-6 shadow-[6px_6px_15px_rgba(0,0,0,0.15)] group-hover:shadow-[8px_8px_20px_rgba(0,0,0,0.15)] transition-shadow border border-gray-200/50 relative before:content-[''] before:absolute before:inset-0 before:bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22 opacity=%220.04%22/%3E%3C/svg%3E')] before:pointer-events-none">
                <p className="font-sans text-lg font-bold text-[var(--color-mendi-dark)] relative z-10 leading-snug">
                  Desi ingredients. Zero bakwaas. <span className="text-[var(--color-mendi-coral)] font-caveat text-3xl md:text-4xl block mt-2 -rotate-2 leading-tight">Drink banata hoon, aur dil mein aata hoon.</span>
                </p>
              </div>
            </div>

            {/* CTA Block */}
            <div className="cta-block flex flex-col items-center md:items-start relative z-60 mt-8 md:-mt-10 self-center md:self-end md:-mr-8 lg:-mr-16 xl:-mr-24">
              <Button size="lg" variant="primary" className="shadow-[4px_6px_0_var(--color-mendi-dark)] animate-[bounce-gentle_3s_infinite] rotate-[-3deg] text-lg md:text-xl px-8 py-6">
                Explore Recipes
              </Button>
              
              <div className="relative mt-4 md:mt-6 text-center md:text-left">
                <span className="font-caveat text-3xl md:text-4xl text-[var(--color-mendi-turquoise)] -rotate-12 inline-block drop-shadow-sm whitespace-nowrap relative">
                  kamaal ka swad, pakka!
                  <svg className="w-8 h-8 absolute -top-8 right-0 md:-right-8 rotate-[135deg] text-[var(--color-mendi-turquoise)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M12 5v14M5 12l7 7 7-7"/>
                  </svg>
                </span>
                <div className="text-[var(--color-mendi-coral)] rotate-3 absolute -top-2 left-1/2 md:left-full md:-ml-8 md:-top-4">
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Cinematic Reel Morphing Video Area */}
        <div className="w-full lg:w-[50%] h-[400px] md:h-[45vh] lg:h-[80vh] flex items-center justify-center relative z-50 pointer-events-none shrink-0 mb-12 lg:mb-0 lg:-ml-20 xl:-ml-28 mt-8 lg:mt-0">
          <div 
            ref={videoWrapperRef} 
            className="relative w-full h-full max-h-full rounded-[40px] md:rounded-[60px] overflow-hidden shadow-[12px_12px_25px_rgba(0,0,0,0.25)] border-[12px] border-white/20 backdrop-blur-md pointer-events-auto origin-center"
          >
            <Image 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80" 
              alt="Mendi pouring a drink" 
              fill 
              className="object-cover"
              priority
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-mendi-cream)] via-transparent to-transparent opacity-60 mix-blend-multiply pointer-events-none" />
          </div>

          {/* New Badge pinned to video card top-left corner */}
          <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 z-50 rotate-[-12deg] w-20 h-20 md:w-24 md:h-24 bg-[var(--color-mendi-lime)] rounded-full flex items-center justify-center shadow-[4px_4px_0_var(--color-mendi-dark)] border-2 border-[var(--color-mendi-dark)] pointer-events-none">
            <span className="font-bebas text-2xl md:text-3xl text-[var(--color-mendi-dark)] -rotate-[-12deg] mt-1">NEW!</span>
          </div>
          
          {/* Reel and Play Button Container */}
          <div className="absolute bottom-2 md:bottom-4 right-4 md:right-8 z-50 origin-bottom-right rotate-[3deg] w-[180px] md:w-[240px] aspect-[9/16] pointer-events-auto group">
            <div 
              className="w-full h-full rounded-xl overflow-hidden shadow-[8px_8px_20px_rgba(0,0,0,0.3)] border-4 border-white cursor-pointer bg-black"
              onClick={() => setActiveVideo("wpjQtk4SHn0")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="https://i.ytimg.com/vi/wpjQtk4SHn0/hqdefault.jpg" 
                alt="YouTube Reel Thumbnail"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
            </div>
            
            {/* Play Button centered at the bottom of the Reel */}
            <div 
              onClick={() => setActiveVideo("wpjQtk4SHn0")}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 md:w-20 md:h-20 bg-[var(--color-mendi-coral)] rounded-full flex items-center justify-center border-2 border-white/50 text-white cursor-pointer hover:scale-110 transition-transform shadow-[4px_6px_15px_rgba(0,0,0,0.2)] z-[60] rotate-human-2"
            >
              <svg className="w-6 h-6 md:w-10 md:h-10 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
        </div>

      </div>
    </section>
    <VideoModal isOpen={!!activeVideo} onClose={() => setActiveVideo(null)} videoId={activeVideo} />
    </>
  );
}
