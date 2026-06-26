"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight, Activity } from "lucide-react";
import { CyberGrid } from "./CyberGrid";
import { NeuralNetwork } from "./NeuralNetwork";
import { MagneticButton } from "@/components/ui/MagneticButton";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <CyberGrid />
      <NeuralNetwork />

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric-blue/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" />
          <span className="text-sm font-medium text-white/80">System Status: Secure & Monitoring</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 max-w-5xl mx-auto"
        >
          <span className="text-white">AI-Powered Security </span>
          <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue via-neon-cyan to-electric-blue animate-gradient-x">
            Intelligence
          </span>
          <span className="text-white"> for Modern Apps</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Automated threat detection, continuous vulnerability scanning, and real-time incident response powered by next-generation neural networks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <MagneticButton className="flex items-center gap-2 group px-8 py-4 text-lg">
            <Activity className="w-5 h-5 text-white group-hover:animate-pulse" />
            <span>Start Scan</span>
          </MagneticButton>

          <MagneticButton variant="secondary" className="flex items-center gap-2 group px-8 py-4 text-lg">
            <span>Explore Dashboard</span>
            <ChevronRight className="w-5 h-5 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </MagneticButton>
        </motion.div>
      </div>

      {/* Floating Holographic Panel Hint */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-6xl px-4 pointer-events-none"
      >
        <div className="h-64 w-full rounded-t-[40px] glass-panel border-t border-x border-white/10 shadow-[0_-20px_50px_rgba(59,130,246,0.1)] overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-charcoal/50 to-transparent" />
          {/* Subtle grid pattern inside panel */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwb2x5Z29uIHBvaW50cz0iNDAsMCA0MCwxIDAsMSAwLDAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48cG9seWdvbiBwb2ludHM9IjEsMCAxLDQwIDAsNDAgMCwwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIi8+PC9zdmc+')] opacity-50" />
        </div>
      </motion.div>
    </section>
  );
};
