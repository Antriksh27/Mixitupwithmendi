"use client";

import React from "react";
export function Footer() {
  return (
    <footer className="w-full bg-[var(--color-mendi-dark)] text-[var(--color-mendi-cream)] py-16 px-6 md:px-12 rounded-t-[var(--radius-3xl)] mt-[-2rem] relative z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.2)]">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Logo */}
        <div className="font-bebas text-4xl sm:text-5xl rotate-human-minus-2 text-center md:text-left leading-none">
          Mix It Up<br/><span className="text-[var(--color-mendi-coral)]">With Mendi</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-end gap-x-8 gap-y-4 font-sans font-bold text-sm tracking-widest uppercase">
          <a href="#" className="hover:text-[var(--color-mendi-amber)] transition-colors">Instagram</a>
          <a href="#" className="hover:text-[var(--color-mendi-amber)] transition-colors">YouTube</a>
          <a href="#" className="hover:text-[var(--color-mendi-amber)] transition-colors">Contact</a>
          <a href="#" className="hover:text-[var(--color-mendi-amber)] transition-colors">Privacy</a>
        </div>

      </div>
      
      <div className="max-w-screen-2xl mx-auto mt-16 pt-8 border-t border-white/10 flex justify-center md:justify-start items-center text-sm font-sans font-semibold text-white/50">
        <p>© {new Date().getFullYear()} Mendi. All rights reserved.</p>
      </div>
    </footer>
  );
}
