/**
 * Hook customizado para controlar o comportamento do header ao rolar a página.
 * O header começa transparente e se torna sólido com blur ao ultrapassar o threshold.
 */

"use client";

import { useState, useEffect } from "react";

export function useScrollHeader(threshold = 50) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    // Verifica a posição inicial
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return isScrolled;
}
