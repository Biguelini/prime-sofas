"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { STEPS } from "@/lib/constants";

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // We use scroll to track the progress of the whole section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="como-funciona"
      ref={containerRef}
      className="bg-white py-32 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Intro */}
        <div className="mb-24 md:text-center">
          <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-blue-600">
            03 — Processo
          </span>
          <h2 className="text-4xl font-light tracking-tighter text-slate-900 sm:text-6xl lg:text-7xl">
            Apenas <span className="font-semibold">Quatro Passos</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500 max-w-2xl md:mx-auto">
            Esqueça burocracias. Nossa jornada foi desenhada para ser rápida, clara e resolver o seu problema no menor tempo possível.
          </p>
        </div>

        {/* Stacked Sticky Cards */}
        <div className="flex flex-col gap-12 pb-32">
          {STEPS.map((step, index) => {
            const isLast = index === STEPS.length - 1;
            // A simple parallax effect using Framer Motion
            return (
              <div
                key={step.step}
                className="sticky top-32 flex h-[400px] w-full flex-col justify-between overflow-hidden rounded-[40px] p-10 shadow-2xl transition-all"
                style={{
                  backgroundColor: `hsl(220, ${15 + index * 5}%, ${95 - index * 5}%)`,
                  top: `calc(100px + ${index * 20}px)`,
                  zIndex: index,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-8xl font-medium tracking-tighter opacity-10 text-slate-900">
                    0{step.step}
                  </span>
                  {!isLast && (
                    <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                  )}
                </div>
                
                <div className="max-w-xl">
                  <h3 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
