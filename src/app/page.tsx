/**
 * Página principal — Monta todas as seções da landing page em ordem.
 * Cada seção é um componente isolado e reutilizável.
 * O Header e WhatsAppFloat são fixos (position: fixed).
 */

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BeforeAfterSection />
        <BenefitsSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <GallerySection />
        <QuoteFormSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
