"use client";

import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { ShieldAlert, TrendingDown } from "lucide-react";
import { AnimatedCard } from "@/components/ui/AnimatedCard";

export const RiskScoreCard: React.FC = () => {
  const [score, setScore] = useState(0);
  const targetScore = 86; // out of 100
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      strokeDashoffset: 440 - (440 * targetScore) / 100,
      transition: { duration: 2, ease: "easeOut", delay: 0.5 }
    });

    // Animate number
    const duration = 2000;
    const startTime = performance.now();

    const animateValue = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setScore(Math.floor(easeProgress * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animateValue);
      }
    };

    requestAnimationFrame(animateValue);
  }, [controls, targetScore]);

  return (
    <AnimatedCard className="p-6 md:p-8 col-span-full lg:col-span-1 flex flex-col justify-between" glowColor="rgba(16, 185, 129, 0.15)">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-medium text-white/80 mb-1">Overall Risk Score</h3>
          <p className="text-sm text-white/50">Based on recent vulnerability scans</p>
        </div>
        <div className="p-2 bg-emerald/10 rounded-lg text-emerald">
          <ShieldAlert className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-center justify-center py-4 relative">
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Background circle */}
          <svg className="w-full h-full transform -rotate-90 absolute inset-0" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="none" />
            <motion.circle
              cx="80"
              cy="80"
              r="70"
              stroke="var(--emerald)"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="440"
              strokeDashoffset="440"
              animate={controls}
              style={{ filter: "drop-shadow(0 0 8px rgba(16,185,129,0.5))" }}
            />
          </svg>

          <div className="text-center z-10">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="text-6xl font-bold text-white tracking-tighter"
            >
              {score}
            </motion.div>
            <div className="text-sm font-medium text-emerald uppercase tracking-widest mt-1">Good</div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-emerald/20 rounded-md text-emerald">
            <TrendingDown className="w-4 h-4" />
          </div>
          <span className="text-sm text-white/70">Risk decreased by 12%</span>
        </div>
        <span className="text-xs text-white/40">vs last week</span>
      </div>
    </AnimatedCard>
  );
};
