"use client";
import { motion } from "framer-motion";
import { Rocket, Brain, Monitor, Globe, TreePine } from "lucide-react";
import { teamRoles } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  Brain,
  Monitor,
};

const sdgBadges = [
  {
    number: "SDG 13",
    title: "Climate Action",
    desc: "Combating deforestation to reduce carbon emissions",
    color: "from-green-600 to-emerald-500",
  },
  {
    number: "SDG 15",
    title: "Life on Land",
    desc: "Protecting, restoring and promoting sustainable forest ecosystems",
    color: "from-emerald-600 to-teal-500",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase">The Mission</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">About DeforShield</h2>
        </motion.div>

        {/* Problem Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-dark rounded-3xl p-8 md:p-10 mb-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <Globe className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-xl font-semibold text-white">The Problem</h3>
          </div>
          <p className="text-slate-300 leading-relaxed text-base md:text-lg mb-4">
            The world loses <span className="text-emerald-400 font-semibold">15 billion trees per year</span> to deforestation —
            accelerating climate change, destroying biodiversity, and displacing indigenous communities. Traditional
            ground-based monitoring is too slow, too expensive, and lacks global coverage.
          </p>
          <p className="text-slate-400 leading-relaxed">
            DeforShield bridges this gap by fusing <span className="text-emerald-300">multi-spectral satellite imagery</span>,{" "}
            <span className="text-emerald-300">NDVI/EVI vegetation analysis</span>, and{" "}
            <span className="text-emerald-300">deep learning CNN models</span> to deliver real-time deforestation detection
            at a planetary scale — alerting agencies in under 60 seconds and guiding precision afforestation efforts
            with AI-powered species recommendations.
          </p>
          <div className="mt-6 flex items-center gap-2 text-emerald-400 text-sm">
            <TreePine className="w-4 h-4" />
            <span>Protecting 1,240 monitored forest zones across 6 continents</span>
          </div>
        </motion.div>

        {/* SDG Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
          {sdgBadges.map((badge, i) => (
            <motion.div
              key={badge.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.12 }}
              className="glass rounded-2xl p-6 flex items-start gap-5"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${badge.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <span className="text-white font-black text-xs text-center leading-tight">{badge.number}</span>
              </div>
              <div>
                <div className="text-white font-semibold mb-1">{badge.title}</div>
                <div className="text-slate-400 text-sm leading-relaxed">{badge.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-center mb-8"
        >
          <span className="text-xs font-semibold tracking-widest text-emerald-500 uppercase">The Team</span>
          <h3 className="text-2xl font-bold text-white mt-1">Built by Multidisciplinary Engineers</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamRoles.map((role, i) => {
            const Icon = iconMap[role.icon] ?? Monitor;
            return (
              <motion.div
                key={role.branch}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
                className="glass-dark rounded-2xl p-6 hover:border-emerald-500/30 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${role.color}20`, border: `1px solid ${role.color}40` }}
                >
                  <Icon className="w-5 h-5" style={{ color: role.color }} />
                </div>
                <h4 className="text-white font-semibold mb-2">{role.branch}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{role.contribution}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-slate-500 text-sm mt-14"
        >
          DeforShield — AI-powered forest intelligence for a greener planet.
        </motion.p>
      </div>
    </section>
  );
}
