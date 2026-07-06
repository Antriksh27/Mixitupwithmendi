import React from "react";
import { cn } from "@/lib/utils";

export function CoffeeRing({ className }: { className?: string }) {
  return (
    <div className={cn("absolute rounded-full border-[12px] border-[#6b4c3a] opacity-30 mix-blend-multiply pointer-events-none w-48 h-48", className)}>
      <div className="absolute inset-0 rounded-full border-4 border-[#6b4c3a] opacity-50 scale-95" />
    </div>
  );
}

export function ScribbleCircle({ className }: { className?: string }) {
  return (
    <svg className={cn("absolute pointer-events-none text-[var(--color-mendi-coral)] overflow-visible drop-shadow-md", className)} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
      <path d="M50,10 C20,10 10,40 15,70 C20,95 70,100 85,75 C100,50 80,15 45,20" />
      <path d="M45,20 C10,25 20,80 50,85 C80,90 90,40 60,15" opacity="0.8"/>
    </svg>
  );
}
