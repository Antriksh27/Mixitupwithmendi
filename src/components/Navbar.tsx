"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { motion, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 px-6 md:px-12",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="font-bebas text-3xl md:text-4xl text-[var(--color-mendi-dark)] rotate-human-minus-2 cursor-pointer leading-[0.85]">
          Mix It Up<br/><span className="text-[var(--color-mendi-amber)]">With Mendi</span>
        </div>

        {/* Links */}
        <nav className="hidden lg:flex items-center gap-8 font-sans font-bold text-sm tracking-widest uppercase text-[var(--color-mendi-dark)]">
          <a href="#" className="hover:text-[var(--color-mendi-coral)] transition-colors">Recipes</a>
          <a href="#" className="hover:text-[var(--color-mendi-coral)] transition-colors">Videos</a>
          <a href="#" className="hover:text-[var(--color-mendi-coral)] transition-colors">Products</a>
          <a href="#" className="hover:text-[var(--color-mendi-coral)] transition-colors">Podcasts</a>
        </nav>

        {/* CTA */}
        <div className="animate-[bounce-gentle_3s_infinite]">
          <Button variant="primary" size="sm" className="rotate-human-2 shadow-[2px_4px_0_var(--color-mendi-dark)] hidden md:inline-flex">
            Mix Something
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
