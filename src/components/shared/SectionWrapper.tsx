/**
 * SectionWrapper — Componente wrapper reutilizável para seções da landing page.
 * Fornece padding consistente, container centralizado e animação de entrada
 * via Framer Motion (fade-in + slide-up ao entrar na viewport).
 */

"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Se true, usa background cinza claro ao invés de branco */
  alternate?: boolean;
}

export function SectionWrapper({
  children,
  id,
  className,
  alternate = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-28 lg:py-32",
        alternate ? "bg-slate-50" : "bg-white",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {children}
      </motion.div>
    </section>
  );
}
