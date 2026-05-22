"use client";
import { motion } from "framer-motion";
import { Trees, MapPin, CheckCircle } from "lucide-react";
import {
  RadialBarChart, RadialBar, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from "recharts";
import { trees, plantationZones } from "@/lib/data";

const priorityColor: Record<string, string> = {
  critical: "#ef4444",
  high: "#f59e0b",
  medium: "#10b981",
};

export default function AfforestationPlanner() {
  return (
    <section id="planner" className="min-h-screen py-20 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-emerald-400 text-sm mb-3">
            <Trees className="w-4 h-4" /> Afforestation Planner
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Precision Replanting Intelligence</h2>
          <p className="text-slate-400 mt-2 max-w-xl mx-auto">
            AI-matched species selection based on soil, climate, and carbon restoration potential.
          </p>
        </div>

        {/* Tree species cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {trees.map((tree, i) => (
            <motion.div
              key={tree.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-5 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-lg font-bold text-white">{tree.name}</div>
                  <div className="text-xs text-slate-500 italic">{tree.scientificName}</div>
                </div>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: tree.color + "22", color: tree.color }}
                >
                  {tree.growthRate}
                </span>
              </div>

              <p className="text-slate-400 text-xs leading-relaxed">{tree.description}</p>

              {/* Suitability bars */}
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Climate Suitability</span>
                    <span style={{ color: tree.color }}>{tree.climateSuitability}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tree.climateSuitability}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: tree.color }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Soil Compatibility</span>
                    <span style={{ color: tree.color }}>{tree.soilCompatibility}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${tree.soilCompatibility}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: tree.color }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-auto glass rounded-lg p-2.5 text-center">
                <div className="text-lg font-bold" style={{ color: tree.color }}>
                  {tree.carbonRestore}t CO₂/ha/yr
                </div>
                <div className="text-xs text-slate-500">Carbon Restoration</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts + zones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar chart */}
          <div className="glass rounded-2xl p-5">
            <div className="text-sm font-semibold text-white mb-4">Carbon Restoration Potential (t CO₂/ha/yr)</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={trees} margin={{ left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f3328" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "#0d2b1c", border: "1px solid #10b981", borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: "#10b981" }}
                  itemStyle={{ color: "#e2e8f0" }}
                />
                <Bar dataKey="carbonRestore" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Plantation zones */}
          <div className="glass rounded-2xl p-5">
            <div className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" /> Suggested Plantation Zones
            </div>
            <div className="space-y-3">
              {plantationZones.map((zone, i) => (
                <motion.div
                  key={zone.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="glass rounded-xl p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="text-sm font-medium text-white">{zone.name}</div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {zone.area} · Soil: {zone.soil}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {zone.trees.map((t) => (
                          <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-bold uppercase px-2 py-0.5 rounded shrink-0"
                      style={{
                        background: priorityColor[zone.priority] + "22",
                        color: priorityColor[zone.priority],
                      }}
                    >
                      {zone.priority}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
