/**
 * WhatsAppFloat — Botão flutuante do WhatsApp fixo no canto inferior direito.
 * Inclui animação de pulse para chamar atenção e link direto para o WhatsApp.
 */

"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/constants";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={`${COMPANY.whatsappLink}?text=${encodeURIComponent("Olá! Gostaria de solicitar um orçamento para higienização de sofá.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 md:h-16 md:w-16"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
    >
      {/* Pulse ring animation */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle className="relative h-7 w-7 md:h-8 md:w-8" fill="white" />
    </motion.a>
  );
}
