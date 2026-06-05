"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle } from "lucide-react";
import { COMPANY, SOFA_TYPES } from "@/lib/constants";
import { quoteFormSchema, type QuoteFormData, generateWhatsAppMessage } from "@/lib/schemas";

export function QuoteFormSection() {
  const [isSuccess, setIsSuccess] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
  });

  const onSubmit = (data: QuoteFormData) => {
    const message = generateWhatsAppMessage(data);
    const whatsappUrl = `${COMPANY.whatsappLink}?text=${message}`;
    setIsSuccess(true);
    window.open(whatsappUrl, "_blank");
    setTimeout(() => { reset(); setIsSuccess(false); }, 5000);
  };

  return (
    <section id="orcamento" className="bg-[#050505] py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="h-[600px] w-[600px] rounded-full bg-blue-900/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Huge Copy */}
        <div>
          <span className="block text-xs font-medium uppercase tracking-widest text-slate-500 mb-8">
            06 — Agendamento
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter text-white leading-tight">
            Pronto para <br />
            <span className="font-semibold italic">renovar</span> seu sofá?
          </h2>
          <p className="mt-8 text-lg text-slate-400 max-w-md">
            Preencha o formulário rapidamente. Nossa equipe entrará em contato via WhatsApp com um orçamento personalizado.
          </p>
        </div>

        {/* Right: Minimal Form */}
        <div className="relative">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center rounded-[32px] bg-white/5 border border-white/10 p-16 text-center backdrop-blur-xl h-full"
              >
                <CheckCircle className="mb-6 h-16 w-16 text-blue-400" />
                <h3 className="mb-2 text-2xl font-semibold text-white">Solicitação Enviada</h3>
                <p className="text-slate-400">Verifique seu WhatsApp para continuar.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-8 rounded-[32px] bg-white/[0.02] border border-white/10 p-8 md:p-12 backdrop-blur-3xl shadow-2xl"
              >
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="relative">
                    <input
                      {...register("name")}
                      placeholder="Nome completo"
                      className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                    {errors.name && <p className="mt-2 text-xs text-red-400">{errors.name.message}</p>}
                  </div>
                  <div className="relative">
                    <input
                      {...register("phone")}
                      placeholder="WhatsApp"
                      className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                    />
                    {errors.phone && <p className="mt-2 text-xs text-red-400">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="relative">
                  <input
                    {...register("neighborhood")}
                    placeholder="Bairro ou Cidade"
                    className="w-full bg-transparent border-b border-white/20 pb-4 text-white placeholder:text-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                  />
                  {errors.neighborhood && <p className="mt-2 text-xs text-red-400">{errors.neighborhood.message}</p>}
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  <div className="relative">
                    <select
                      {...register("sofaCount")}
                      defaultValue=""
                      className="w-full bg-transparent border-b border-white/20 pb-4 text-white/70 appearance-none focus:border-blue-500 focus:outline-none transition-colors [&>option]:bg-slate-900"
                    >
                      <option value="" disabled>Quantidade</option>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n.toString()}>{n} item{n > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                    {errors.sofaCount && <p className="mt-2 text-xs text-red-400">{errors.sofaCount.message}</p>}
                  </div>
                  <div className="relative">
                    <select
                      {...register("sofaType")}
                      defaultValue=""
                      className="w-full bg-transparent border-b border-white/20 pb-4 text-white/70 appearance-none focus:border-blue-500 focus:outline-none transition-colors [&>option]:bg-slate-900"
                    >
                      <option value="" disabled>Tipo de estofado</option>
                      {SOFA_TYPES.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.sofaType && <p className="mt-2 text-xs text-red-400">{errors.sofaType.message}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-5 text-sm font-semibold text-black transition-all hover:bg-slate-200 disabled:opacity-50 mt-4"
                >
                  Enviar Solicitação
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
