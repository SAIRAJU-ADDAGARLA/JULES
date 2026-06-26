"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RiskScoreCard } from "./RiskScoreCard";
import { VulnerabilityChart } from "./VulnerabilityChart";
import { ActivityTimeline } from "./ActivityTimeline";
import { TechStackPanel } from "./TechStackPanel";

export const Dashboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10">
      <motion.div style={{ opacity }} className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          <span className="text-white">Security </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-electric-blue">
            Operations Center
          </span>
        </h2>
        <p className="text-white/60 max-w-2xl">
          Real-time insights and AI-driven analysis of your application&apos;s security posture.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div style={{ y: y1 }} className="col-span-full lg:col-span-1">
           <RiskScoreCard />
        </motion.div>

        <div className="col-span-full lg:col-span-2">
          <VulnerabilityChart />
        </div>

        <div className="col-span-full lg:col-span-1">
          <ActivityTimeline />
        </div>

        <div className="col-span-full lg:col-span-1">
           <TechStackPanel />
        </div>

        <div className="col-span-full lg:col-span-3">
           {/* Placeholder for larger complex component like threat heatmap or detailed logs */}
           <div className="h-full min-h-[400px] rounded-2xl bg-charcoal/40 border border-white/5 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGgyMHYyMEgweiIgZmlsbD0ibm9uZSIvPjxwb2x5Z29uIHBvaW50cz0iMjAsMCAyMCwxIDAsMSAwLDAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMikiLz48cG9seWdvbiBwb2ludHM9IjEsMCAxLDIwIDAsMjAgMCwwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDIpIi8+PC9zdmc+')] opacity-50 group-hover:opacity-100 transition-opacity duration-1000" />
             <div className="w-16 h-16 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center mb-4 text-electric-blue">
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
             </div>
             <h3 className="text-xl font-medium text-white/90 mb-2">Global Threat Map</h3>
             <p className="text-white/50 max-w-md">Visualizing incoming attacks and AI mitigation strategies across geographic regions.</p>
           </div>
        </div>
      </div>
    </section>
  );
};
