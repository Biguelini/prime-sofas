"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/constants";

export function GallerySection() {
  // Duplicar imagens para criar o efeito contínuo (Marquee)
  const marqueeImages = [...GALLERY_IMAGES, ...GALLERY_IMAGES, ...GALLERY_IMAGES];

  return (
    <section id="galeria" className="bg-[#050505] py-24 overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mb-16">
        <span className="block text-xs font-medium uppercase tracking-widest text-slate-500 mb-4">
          05 — Nosso Padrão
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white">
          Excelência em <span className="font-semibold italic">Detalhes</span>
        </h2>
      </div>

      <div className="relative mt-12 flex w-full flex-col gap-6">
        {/* Marquee Wrapper */}
        <div className="flex w-max overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: "-33.33%" }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
            className="flex gap-6 px-3"
          >
            {marqueeImages.map((image, index) => (
              <div 
                key={index}
                className="relative aspect-[4/3] w-[300px] md:w-[450px] lg:w-[600px] overflow-hidden rounded-[24px] bg-slate-900 group"
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 300px, (max-width: 1024px) 450px, 600px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
