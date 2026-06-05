"use client";

import { useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { motion } from "framer-motion";

export function BeforeAfterSection() {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <section id="antes-depois" className="bg-[#050505] py-24 flex flex-col items-center">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <span className="block text-xs font-medium uppercase tracking-widest text-slate-500 mb-4">
          01 — Resultados Reais
        </span>
        <h2 className="text-4xl md:text-5xl font-light tracking-tighter text-white">
          A Diferença <span className="font-semibold italic">Absoluta</span>
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        <div className="relative aspect-[4/5] sm:aspect-video w-full overflow-hidden rounded-[32px] md:rounded-[40px] border border-white/10 shadow-2xl">
          
          {/* Image Before (Back) */}
          <div className="absolute inset-0">
            <Image
              src="/images/before-1.png"
              alt="Sofá antes da higienização (sujo e manchado)"
              fill
              className="object-cover pointer-events-none"
              priority
            />
            {/* Label Before */}
            <div className="absolute left-6 top-6 rounded-full bg-black/60 px-4 py-2 backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wide text-white uppercase">
                Antes
              </span>
            </div>
          </div>

          {/* Image After (Front - clipped) */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src="/images/after-1.png"
              alt="Sofá após higienização (limpo e renovado)"
              fill
              className="object-cover pointer-events-none"
              priority
            />
            {/* Label After */}
            <div className="absolute right-6 top-6 rounded-full bg-blue-600/90 px-4 py-2 backdrop-blur-md">
              <span className="text-xs font-semibold tracking-wide text-white uppercase">
                Depois
              </span>
            </div>
          </div>

          {/* Slider Line & Handle Visuals */}
          <div
            className="absolute bottom-0 top-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-900 shadow-2xl">
              <MoveHorizontal className="h-5 w-5" />
            </div>
          </div>

          {/* Invisible Native Input Slider for perfect tracking */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />
        </div>
      </motion.div>
    </section>
  );
}
