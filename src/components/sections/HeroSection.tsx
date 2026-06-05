"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { COMPANY, HERO_STATS } from "@/lib/constants";
import { MagneticButton } from "@/components/shared/MagneticButton";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full bg-[#0a0a0c] overflow-hidden flex flex-col justify-end pb-12 pt-32"
    >
      {/* Subtle Noise / Texture overlay to avoid flat AI look */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Dramatic ambient light (Not a standard radial gradient) */}
      <div className="pointer-events-none absolute -top-[20%] left-[-10%] h-[60%] w-[50%] rounded-full bg-blue-900/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-10%] right-[-5%] h-[40%] w-[40%] rounded-full bg-indigo-900/20 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        
        {/* Top minimal badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-slate-400"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
          </span>
          São Paulo & Região
        </motion.div>

        {/* Massive Editorial Typography */}
        <div className="flex flex-col gap-2 md:gap-0 relative z-20">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[12vw] leading-none tracking-tighter text-white md:text-[8vw] lg:text-[120px] font-medium"
          >
            HIGIENIZAÇÃO
          </motion.h1>
          
          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-12">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="text-[12vw] leading-none tracking-tighter text-slate-300 md:text-[8vw] lg:text-[120px] italic font-light drop-shadow-2xl"
            >
              PROFISSIONAL
            </motion.h1>
          </div>
        </div>

        {/* Context Paragraph - Moved below to avoid image overlap naturally */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className="mt-8 max-w-[420px] text-base leading-relaxed text-slate-400 relative z-20"
        >
          Eliminamos manchas, ácaros, bactérias e odores. Restauramos a beleza original do seu estofado com tecnologia de extração avançada.
        </motion.p>

        {/* Bottom Bar: Button + Stats */}
        <div className="mt-16 flex flex-col items-start gap-12 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between lg:mt-24 relative z-20">
          
          <MagneticButton
            as="a"
            href={`${COMPANY.whatsappLink}?text=${encodeURIComponent("Olá! Gostaria de um orçamento premium.")}`}
            target="_blank"
            className="group flex h-16 items-center justify-between gap-6 rounded-full bg-white px-8 text-sm text-black hover:bg-slate-200"
          >
            <span className="font-semibold uppercase tracking-wide">Agendar Orçamento</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-600">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </MagneticButton>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex gap-10"
          >
            {HERO_STATS.slice(0, 2).map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-2xl font-light text-white">{stat.value}</span>
                <span className="text-xs uppercase tracking-wider text-slate-500 mt-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

      </div>

      {/* Edge-to-Edge Image Wrapper - Modern SaaS feeling */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="pointer-events-none absolute right-0 top-[20%] hidden w-[45%] md:block lg:top-[15%] lg:w-[40%] z-0"
      >
        <div 
          className="relative aspect-[4/3] w-full overflow-hidden rounded-l-[40px] shadow-2xl shadow-black/50"
        >
          <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-10" />
          <Image
            src="/images/hero-sofa.png"
            alt="Sofá de luxo limpo"
            fill
            className="object-cover object-left"
            priority
          />
        </div>
      </motion.div>
    </section>
  );
}
