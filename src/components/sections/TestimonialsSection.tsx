"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="depoimentos" className="bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 text-white flex flex-col justify-center items-center overflow-hidden min-h-[80vh]">
      <div className="mx-auto w-full max-w-5xl">
        <div className="mb-20 text-center">
          <span className="block text-xs font-medium uppercase tracking-widest text-slate-500 mb-4">
            04 — O que dizem
          </span>
        </div>

        <div className="relative min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center absolute w-full"
            >
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-light italic tracking-tight leading-tight mb-12 text-slate-200">
                &ldquo;{current.text}&rdquo;
              </h2>
              <div className="flex flex-col items-center justify-center gap-2">
                <span className="text-lg font-medium tracking-wide">{current.name}</span>
                <span className="text-sm text-slate-500 uppercase tracking-widest">{current.location}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Navigation */}
        <div className="mt-24 flex items-center justify-center gap-4">
          <button 
            onClick={handlePrev}
            className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-transparent transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${i === currentIndex ? "w-8 bg-white" : "w-2 bg-white/20"}`}
              />
            ))}
          </div>
          <button 
            onClick={handleNext}
            className="group flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-transparent transition-colors hover:bg-white/10"
          >
            <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
}
