"use client";

import { useRef, useState, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "a";
  href?: string;
  target?: string;
  rel?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  as = "button",
  href,
  target,
  rel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    // Multiplicador menor para movimento mais sutil (efeito magnético elegante)
    setPosition({ x: middleX * 0.15, y: middleY * 0.15 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const innerProps = {
    className: cn(
      "relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold transition-colors duration-300",
      className
    ),
    onClick,
    href,
    target,
    rel,
  };

  const content = (
    <motion.div
      className="relative z-10 flex items-center justify-center gap-2"
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className="relative inline-block cursor-pointer"
    >
      {as === "a" ? (
        <a {...innerProps}>{content}</a>
      ) : (
        <button {...innerProps}>{content}</button>
      )}
    </div>
  );
}
