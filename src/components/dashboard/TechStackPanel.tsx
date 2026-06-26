"use client";

import React from "react";
import { motion } from "framer-motion";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { CheckCircle2, AlertCircle, XCircle } from "lucide-react";

const techStack = [
  { name: "React / Next.js", version: "14.1.0", status: "secure", icon: "⚛️" },
  { name: "Tailwind CSS", version: "3.4.1", status: "secure", icon: "🌊" },
  { name: "Node.js", version: "18.17.0", status: "warning", icon: "🟢", issue: "Update available (20.x)" },
  { name: "PostgreSQL", version: "13.2", status: "critical", icon: "🐘", issue: "CVE-2023-XXXX detected" },
  { name: "Redis", version: "7.2.4", status: "secure", icon: "🔴" },
];

export const TechStackPanel: React.FC = () => {
  return (
    <AnimatedCard className="p-6 md:p-8 col-span-full lg:col-span-1 flex flex-col" glowColor="rgba(6, 182, 212, 0.15)">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-white/80 mb-1">Technology Stack</h3>
        <p className="text-sm text-white/50">Vulnerability assessment by component</p>
      </div>

      <div className="flex flex-col gap-3 flex-1 overflow-y-auto no-scrollbar">
        {techStack.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl" role="img" aria-label={tech.name}>{tech.icon}</span>
              <div>
                <p className="text-sm font-medium text-white/90">{tech.name}</p>
                <p className="text-xs text-white/40">v{tech.version}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {tech.status === 'secure' && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald/10 border border-emerald/20 text-emerald">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">Secure</span>
                </div>
              )}
              {tech.status === 'warning' && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber/10 border border-amber/20 text-amber">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">Update</span>
                </div>
              )}
              {tech.status === 'critical' && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red/10 border border-red/20 text-red">
                  <XCircle className="w-3.5 h-3.5" />
                  <span className="text-xs font-medium">Vuln</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedCard>
  );
};
