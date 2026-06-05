"use client";

import { motion } from "framer-motion";
import { Bug, Sparkles, Wind, Timer, ShieldCheck, Home } from "lucide-react";

const BENEFITS_DATA = [
  {
    title: "Erradicação de Ácaros",
    desc: "Remoção de 99.9% de ácaros, fungos e alérgenos microscópicos. Ideal para quem sofre com alergias e problemas respiratórios.",
    icon: Bug,
    color: "text-blue-400",
    bgIcon: "bg-blue-500/10",
  },
  {
    title: "Remoção de Manchas",
    desc: "Tratamento intensivo para manchas complexas como café, vinho e gordura. Restauramos a cor original.",
    icon: Sparkles,
    color: "text-indigo-400",
    bgIcon: "bg-indigo-500/10",
  },
  {
    title: "Sem Odores",
    desc: "Neutralização total de cheiros persistentes, como urina de pets, mofo e umidade impregnada no tecido.",
    icon: Wind,
    color: "text-slate-300",
    bgIcon: "bg-white/10",
  },
  {
    title: "Secagem Rápida",
    desc: "Sua sala pronta para uso em poucas horas graças ao nosso sistema de extração de alto vácuo.",
    icon: Timer,
    color: "text-cyan-400",
    bgIcon: "bg-cyan-500/10",
  },
  {
    title: "Química Segura",
    desc: "Usamos agentes de limpeza biodegradáveis. Zero riscos para crianças, cães, gatos e meio ambiente.",
    icon: ShieldCheck,
    color: "text-green-400",
    bgIcon: "bg-green-500/10",
  },
  {
    title: "Conforto Total",
    desc: "Atendimento 100% domiciliar em toda a Grande São Paulo. Sem necessidade de transportar o móvel.",
    icon: Home,
    color: "text-purple-400",
    bgIcon: "bg-purple-500/10",
  }
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Section Header */}
        <div className="mb-20 flex flex-col items-start md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="mb-4 block text-xs font-medium uppercase tracking-widest text-slate-500">
              02 — Diferenciais
            </span>
            <h2 className="text-4xl font-light tracking-tighter sm:text-6xl lg:text-7xl">
              Nossa <span className="font-semibold">Tecnologia</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Nós não fazemos apenas uma limpeza superficial. Utilizamos extração de alto vácuo combinada com agentes biodegradáveis para restaurar completamente seu estofado.
          </p>
        </div>

        {/* Uniform Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BENEFITS_DATA.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-[32px] bg-[#111113] p-8 lg:p-10 border border-white/5 transition-colors hover:bg-[#1a1a1c] hover:border-white/10 flex flex-col sm:flex-row items-start gap-6"
              >
                {/* Subtle Glow on Hover */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[200px] w-[200px] rounded-full bg-white/5 blur-[80px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${item.bgIcon} relative z-10`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-xl lg:text-2xl font-medium tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm lg:text-base text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
