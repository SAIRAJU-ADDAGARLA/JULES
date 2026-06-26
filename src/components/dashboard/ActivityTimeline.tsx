"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bug, Lock, Server, ShieldCheck, Zap } from "lucide-react";
import { AnimatedCard } from "@/components/ui/AnimatedCard";
import { cn } from "@/lib/utils";

const activities = [
  {
    id: 1,
    title: "SQL Injection vulnerability patched",
    time: "2 mins ago",
    icon: Lock,
    color: "emerald",
    type: "fix"
  },
  {
    id: 2,
    title: "New sub-domain discovered",
    time: "1 hour ago",
    icon: Server,
    color: "electric-blue",
    type: "discovery"
  },
  {
    id: 3,
    title: "Automated scan completed",
    time: "3 hours ago",
    icon: ShieldCheck,
    color: "neon-cyan",
    type: "scan"
  },
  {
    id: 4,
    title: "Outdated dependency detected",
    time: "5 hours ago",
    icon: Bug,
    color: "amber",
    type: "alert"
  },
  {
    id: 5,
    title: "AI Agent initiated deep scan",
    time: "12 hours ago",
    icon: Zap,
    color: "purple-500",
    type: "system"
  }
];

export const ActivityTimeline: React.FC = () => {
  return (
    <AnimatedCard className="p-6 md:p-8 col-span-full lg:col-span-1 h-[400px] flex flex-col" glowColor="rgba(59, 130, 246, 0.1)">
      <div className="mb-6">
        <h3 className="text-lg font-medium text-white/80 mb-1">Recent Activity</h3>
        <p className="text-sm text-white/50">AI Agent and System logs</p>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pr-2 relative">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-white/10 z-0" />

        <div className="flex flex-col gap-6 relative z-10">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            const colorMap: Record<string, string> = {
              "emerald": "text-emerald bg-emerald/10 border-emerald/20",
              "electric-blue": "text-electric-blue bg-electric-blue/10 border-electric-blue/20",
              "neon-cyan": "text-neon-cyan bg-neon-cyan/10 border-neon-cyan/20",
              "amber": "text-amber bg-amber/10 border-amber/20",
              "purple-500": "text-purple-400 bg-purple-500/10 border-purple-500/20",
            };

            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className={cn(
                  "p-2 rounded-full border relative z-10 transition-transform group-hover:scale-110",
                  colorMap[activity.color]
                )}>
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 pt-1">
                  <p className="text-sm font-medium text-white/80 group-hover:text-white transition-colors">{activity.title}</p>
                  <p className="text-xs text-white/40 mt-1">{activity.time}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedCard>
  );
};
