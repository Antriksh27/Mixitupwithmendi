import React from "react";
import { cn } from "@/lib/utils";

export function Tape({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div 
      className={cn("absolute bg-white/70 backdrop-blur-sm shadow-sm mix-blend-overlay z-50 overflow-hidden", className)} 
      {...props}
    >
      {/* Torn edges effect using CSS */}
      <div className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-transparent to-white/40 skew-x-12 mix-blend-overlay" />
      <div className="absolute inset-y-0 right-0 w-2 bg-gradient-to-l from-transparent to-white/40 -skew-x-12 mix-blend-overlay" />
    </div>
  );
}
