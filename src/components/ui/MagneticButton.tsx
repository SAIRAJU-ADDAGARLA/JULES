"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className,
  variant = "primary",
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);

    if (onMouseMove) {
        onMouseMove(e);
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setIsHovered(false);
    x.set(0);
    y.set(0);

    if (onMouseLeave) {
        onMouseLeave(e);
    }
  };

  const variants = {
    primary: "bg-electric-blue text-white hover:bg-electric-blue/90 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] border border-electric-blue/50",
    secondary: "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-white/20 backdrop-blur-md",
    outline: "bg-transparent text-white border border-white/20 hover:border-white/40 hover:bg-white/5",
  };

  // We extract framer-motion specific handlers that conflict with standard React handlers
  // from the rest of the props to avoid type errors.
  const { onAnimationStart, onDragStart, onDragEnd, onDrag, ...safeProps } = props as React.ButtonHTMLAttributes<HTMLButtonElement> & { onAnimationStart?: unknown, onDragStart?: unknown, onDragEnd?: unknown, onDrag?: unknown };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={(e) => {
          setIsHovered(true);
          if (onMouseEnter) onMouseEnter(e);
      }}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "relative px-6 py-3 rounded-full font-medium transition-colors duration-300 overflow-hidden group",
        variants[variant],
        className
      )}
      {...safeProps}
    >
      <span className="relative z-10">{children}</span>

      {/* Ripple/Glow background effect */}
      {variant === 'primary' && (
         <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out" />
      )}
    </motion.button>
  );
};
