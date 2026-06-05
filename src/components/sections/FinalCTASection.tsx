"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export function FinalCTASection() {
  return (
    <section className="bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-4xl text-center"
      >
        <h2 className="text-4xl md:text-6xl font-light tracking-tighter text-white mb-10">
          Transforme seu ambiente <br />
          <span className="font-semibold italic text-blue-400">hoje mesmo.</span>
        </h2>

        <a
          href={`${COMPANY.whatsappLink}?text=${encodeURIComponent("Olá! Gostaria de agendar uma higienização de sofá.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-4 rounded-full bg-white px-10 py-5 text-sm font-semibold text-black transition-transform hover:scale-105"
        >
          INICIAR ATENDIMENTO
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>

        <div className="mt-12 flex items-center justify-center gap-8 text-xs font-medium uppercase tracking-widest text-slate-500">
          <span>Rápido</span>
          <span>•</span>
          <span>Seguro</span>
          <span>•</span>
          <span>Garantido</span>
        </div>
      </motion.div>
    </section>
  );
}
