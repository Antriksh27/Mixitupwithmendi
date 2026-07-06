"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
const questions = [
  {
    title: "How much effort are we putting in?",
    options: ["Zero. I want it now.", "I can shake a tin.", "I'm feeling fancy."],
  },
  {
    title: "What's the base?",
    options: ["Clear spirits", "Dark & stormy", "Surprise me"],
  },
];

export function DrinkQuiz() {
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = () => {
    if (step < questions.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setStep(0);
    setShowResult(false);
  };

  return (
    <SectionWrapper mood="lime" className="min-h-[90vh] flex flex-col items-center justify-center relative">
      <div className="flex flex-wrap justify-center items-center gap-x-3 md:gap-x-5 gap-y-2 mb-16 relative max-w-5xl mx-auto text-center">
        <AnimatedHeadline text="WHAT SHOULD I" className="text-4xl sm:text-5xl md:text-7xl" />
        <span className="font-caveat text-6xl sm:text-[4.5rem] md:text-[7.5rem] text-[var(--color-mendi-coral)] -rotate-[8deg] leading-[0.8] mx-2 drop-shadow-md inline-block relative z-10 -translate-y-2 md:-translate-y-6">drink</span>
        <AnimatedHeadline text="TONIGHT?" className="text-4xl sm:text-5xl md:text-7xl" />
      </div>
      
      <div className="w-full max-w-2xl relative min-h-[300px]">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, x: -50, rotate: -5 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="bg-white p-8 md:p-12 rounded-[var(--radius-3xl)] shadow-xl rotate-human-minus-1"
            >
              <span className="text-[var(--color-mendi-amber)] font-bold font-sans tracking-widest uppercase mb-4 block">Question {step + 1} of {questions.length}</span>
              <h3 className="font-bebas text-3xl sm:text-4xl mb-8">{questions[step].title}</h3>
              <div className="flex flex-col gap-4">
                {questions[step].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={handleOptionClick}
                    className="w-full text-left font-sans font-bold text-lg px-6 py-4 rounded-xl border-2 border-gray-100 hover:border-[var(--color-mendi-dark)] hover:bg-[var(--color-mendi-cream)] transition-all hover:scale-[1.02]"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-[var(--color-mendi-dark)] text-white p-8 md:p-12 rounded-[var(--radius-3xl)] shadow-2xl rotate-human-2 text-center relative overflow-hidden"
            >
              {/* Fake confetti burst */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 1], opacity: [1, 1, 0] }}
                transition={{ duration: 1.5 }}
                className="absolute inset-0 flex items-center justify-center text-8xl pointer-events-none"
              >
                🎉
              </motion.div>

              <h3 className="font-caveat text-3xl sm:text-4xl text-[var(--color-mendi-turquoise)] mb-2 -rotate-3">Your Perfect Match:</h3>
              <div className="font-bebas text-4xl sm:text-5xl md:text-6xl mb-6 text-[var(--color-mendi-cream)] drop-shadow-md">TADKA JAMUN SMASH</div>
              <p className="font-sans text-gray-300 mb-10 max-w-sm mx-auto">
                Spicy, sweet, and exactly what you need right now. Trust me on this one.
              </p>
              
              <div className="flex justify-center gap-4">
                <Button variant="primary" className="bg-[var(--color-mendi-lime)] text-[var(--color-mendi-dark)]">View Recipe</Button>
                <Button variant="ghost" className="text-gray-300 hover:text-white" onClick={resetQuiz}>Start Over</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Surprise Me Button floating nearby */}
      {!showResult && (
        <motion.div 
          className="absolute bottom-10 right-10 md:right-32"
          whileHover={{ scale: 1.1, rotate: -5 }}
        >
          <div className="relative group cursor-pointer" onClick={() => setShowResult(true)}>
            <div className="absolute inset-0 bg-[var(--color-mendi-coral)] rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative bg-[var(--color-mendi-amber)] border-2 border-[var(--color-mendi-dark)] rounded-full px-6 py-3 font-bebas text-2xl rotate-human-3 flex items-center gap-2">
              <span>🎲</span> Surprise Me
            </div>
          </div>
        </motion.div>
      )}
    </SectionWrapper>
  );
}
