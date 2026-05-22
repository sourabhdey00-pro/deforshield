"use client";
import { motion } from "framer-motion";
import { Satellite, Cpu, BarChart3, Brain, Bell, Trees } from "lucide-react";
import { workflowSteps } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Satellite,
  Cpu,
  BarChart3,
  Brain,
  Bell,
  Trees,
};

export default function Workflow() {
  return (
    <section id="workflow" className="py-24 px-6 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase">How It Works</span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Detection Pipeline</h2>
        <p className="text-slate-400 mt-3 max-w-xl mx-auto">
          From raw satellite imagery to actionable afforestation recommendations in under 60 seconds.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical green line */}
        <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-emerald-500 via-emerald-400 to-emerald-600 hidden sm:block" />

        <div className="flex flex-col gap-6">
          {workflowSteps.map((step, i) => {
            const Icon = iconMap[step.icon] ?? Cpu;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-6 group"
              >
                {/* Step icon node */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl glass border border-emerald-500/30 flex items-center justify-center group-hover:border-emerald-400/60 group-hover:bg-emerald-500/10 transition-all duration-300">
                    <Icon className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                    <span className="text-[10px] font-bold text-emerald-400">{step.id}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 glass rounded-2xl p-5 group-hover:border-emerald-500/30 transition-all duration-300 min-w-0">
                  <h3 className="text-white font-semibold text-base mb-1">{step.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{step.caption}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
