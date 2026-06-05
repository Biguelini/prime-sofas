/**
 * Schemas de validação Zod para o formulário de orçamento.
 * Garante que os dados enviados pelo usuário estejam no formato correto
 * antes de gerar a mensagem para WhatsApp.
 */

import { z } from "zod";

export const quoteFormSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome muito longo"),
  phone: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .max(15, "Telefone inválido")
    .regex(/^[\d\s()+-]+$/, "Formato de telefone inválido"),
  neighborhood: z
    .string()
    .min(2, "Bairro deve ter pelo menos 2 caracteres")
    .max(100, "Bairro muito longo"),
  sofaCount: z
    .string()
    .min(1, "Selecione a quantidade de sofás"),
  sofaType: z
    .string()
    .min(1, "Selecione o tipo de sofá"),
  message: z
    .string()
    .max(500, "Mensagem muito longa")
    .optional(),
});

export type QuoteFormData = z.infer<typeof quoteFormSchema>;

/**
 * Gera uma mensagem formatada para enviar via WhatsApp
 * com os dados do formulário de orçamento.
 */
export function generateWhatsAppMessage(data: QuoteFormData): string {
  const lines = [
    `🛋️ *Solicitação de Orçamento - Prime Sofás*`,
    ``,
    `👤 *Nome:* ${data.name}`,
    `📱 *Telefone:* ${data.phone}`,
    `📍 *Bairro:* ${data.neighborhood}`,
    `🛋️ *Quantidade:* ${data.sofaCount} sofá(s)`,
    `📋 *Tipo:* ${data.sofaType}`,
  ];

  if (data.message) {
    lines.push(`💬 *Mensagem:* ${data.message}`);
  }

  lines.push(``, `Enviado pelo site Prime Sofás`);

  return encodeURIComponent(lines.join("\n"));
}
