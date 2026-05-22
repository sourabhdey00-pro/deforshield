"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard, Satellite, ScanSearch, Trees, GitBranch, Info,
  Bell, AlertTriangle, CheckCircle, Activity, Zap,
} from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { mapZones, alerts, forestTrendData, detectionTimeline } from "@/lib/data";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#dashboard" },
  { id: "satellite", label: "Satellite Feed", icon: Satellite, href: "#dashboard" },
  { id: "detection", label: "AI Detection", icon: ScanSearch, href: "#detection" },
  { id: "planner", label: "Afforestation Planner", icon: Trees, href: "#planner" },
  { id: "workflow", label: "Workflow", icon: GitBranch, href: "#workflow" },
  { id: "about", label: "About", icon: Info, href: "#about" },
];

const statusColor: Record<string, string> = {
  healthy: "#10b981",
  deforested: "#ef4444",
  risk: "#f59e0b",
};

const statusLabel: Record<string, string> = {
  healthy: "Healthy",
  deforested: "Deforested",
  risk: "High Risk",
};

function CircularProgress({ value, size = 80 }: { value: number; size?: number }) {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#1f3328" strokeWidth={8} fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="#10b981"
        strokeWidth={8}
        fill="none"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-1000"
      />
    </svg>
  );
}

export default function Dashboard() {
  const [activeZone, setActiveZone] = useState<number | null>(null);

  return (
    <section id="dashboard" className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 glass-dark border-r border-emerald-500/20 py-6 px-3 gap-1">
        <div className="px-3 mb-4">
          <div className="text-xs text-emerald-500 font-semibold uppercase tracking-widest">Navigation</div>
        </div>
        {sidebarItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all text-sm group"
          >
            <item.icon className="w-4 h-4 group-hover:text-emerald-400" />
            {item.label}
          </a>
        ))}
      </aside>

      {/* Main */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Mission Control</h2>
              <p className="text-slate-500 text-sm">Global Forest Intelligence Dashboard</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 glass rounded-full text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              LIVE
            </div>
          </div>

          {/* Top cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Active Satellites", value: "4", icon: Satellite, color: "text-blue-400" },
              { label: "Alerts Today", value: "12", icon: Bell, color: "text-red-400" },
              { label: "AI Confidence", value: "94.2%", icon: Zap, color: "text-yellow-400" },
              { label: "Forests Healthy", value: "1,154", icon: CheckCircle, color: "text-emerald-400" },
            ].map((card) => (
              <motion.div
                key={card.label}
                whileHover={{ y: -4 }}
                className="glass rounded-xl p-4"
              >
                <div className={`${card.color} mb-1`}>
                  <card.icon className="w-5 h-5" />
                </div>
                <div className="text-xl font-bold text-white">{card.value}</div>
                <div className="text-slate-500 text-xs">{card.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Map */}
            <div className="lg:col-span-2 glass rounded-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-emerald-500/20 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Global Forest Monitor</span>
                <div className="flex gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Healthy</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" />Deforested</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />Risk</span>
                </div>
              </div>
              <div className="relative h-64" style={{ background: "url('https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/2023-06-01/250m/6/10/28.jpg') center/cover" }}>
                <div className="absolute inset-0 bg-[#0a1f14]/60" />
                {mapZones.map((zone) => (
                  <div
                    key={zone.id}
                    className="absolute cursor-pointer"
                    style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                    onMouseEnter={() => setActiveZone(zone.id)}
                    onMouseLeave={() => setActiveZone(null)}
                  >
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white/30 pulse-ring"
                      style={{ background: statusColor[zone.status] }}
                    />
                    {activeZone === zone.id && (
                      <div className="absolute left-5 top-0 z-20 glass-dark rounded-lg px-3 py-2 text-xs text-white w-44 shadow-xl whitespace-nowrap">
                        <div className="font-semibold text-emerald-400">{zone.label}</div>
                        <div className="text-slate-300 mt-0.5">{zone.description}</div>
                        <div className="mt-1 font-medium" style={{ color: statusColor[zone.status] }}>
                          {statusLabel[zone.status]}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-slate-600 text-right px-3 py-1">© NASA GIBS / MODIS Terra</p>
            </div>

            {/* Health + timeline */}
            <div className="flex flex-col gap-4">
              {/* Forest Health Score */}
              <div className="glass rounded-2xl p-4 flex items-center gap-4">
                <div className="relative">
                  <CircularProgress value={74} />
                  <div className="absolute inset-0 flex items-center justify-center text-emerald-400 font-bold text-sm">74%</div>
                </div>
                <div>
                  <div className="text-white font-semibold">Forest Health</div>
                  <div className="text-slate-400 text-xs">Global composite index</div>
                  <div className="text-xs text-amber-400 mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> -2.3% this month
                  </div>
                </div>
              </div>

              {/* Detection Timeline */}
              <div className="glass rounded-2xl p-4 flex-1">
                <div className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" /> Detection Feed
                </div>
                <div className="space-y-2.5">
                  {detectionTimeline.map((item, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                        item.severity === "critical" ? "bg-red-500" :
                        item.severity === "warning" ? "bg-amber-500" : "bg-emerald-500"
                      }`} />
                      <div>
                        <div className="text-xs text-slate-300">{item.event}</div>
                        <div className="text-xs text-slate-500">{item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Trend chart + alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            {/* Line chart */}
            <div className="glass rounded-2xl p-4">
              <div className="text-sm font-semibold text-white mb-4">Forest Coverage Trend 2024</div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={forestTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1f3328" />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis domain={[60, 70]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} width={35} />
                  <Tooltip
                    contentStyle={{ background: "#0d2b1c", border: "1px solid #10b981", borderRadius: 8, fontSize: 12 }}
                    labelStyle={{ color: "#10b981" }}
                    itemStyle={{ color: "#e2e8f0" }}
                  />
                  <Line type="monotone" dataKey="coverage" stroke="#10b981" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Alerts panel */}
            <div className="glass rounded-2xl p-4">
              <div className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Bell className="w-4 h-4 text-red-400" /> Active Alerts
              </div>
              <div className="space-y-2">
                {alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    whileHover={{ x: 4 }}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs ${
                      alert.severity === "critical"
                        ? "bg-red-500/10 border border-red-500/30"
                        : alert.severity === "high"
                        ? "bg-amber-500/10 border border-amber-500/30"
                        : "bg-yellow-500/10 border border-yellow-500/30"
                    }`}
                  >
                    <div>
                      <div className={`font-semibold ${
                        alert.severity === "critical" ? "text-red-400" :
                        alert.severity === "high" ? "text-amber-400" : "text-yellow-400"
                      }`}>{alert.region}</div>
                      <div className="text-slate-400">{alert.time} · {alert.area} cleared</div>
                    </div>
                    <span className={`uppercase font-bold text-[10px] px-2 py-0.5 rounded ${
                      alert.severity === "critical" ? "bg-red-500/20 text-red-400" :
                      alert.severity === "high" ? "bg-amber-500/20 text-amber-400" : "bg-yellow-500/20 text-yellow-400"
                    }`}>{alert.severity}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Satellite feed shimmer */}
          <div className="glass rounded-2xl p-4 mt-4">
            <div className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Satellite className="w-4 h-4 text-blue-400" /> Live Satellite Feed — Sentinel-2
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { date: "2023-06-01", label: "SAT-01" },
                { date: "2023-06-15", label: "SAT-02" },
                { date: "2023-07-01", label: "SAT-03" },
                { date: "2023-08-15", label: "SAT-04" },
              ].map((tile, i) => (
                <div key={i}>
                  <div className="relative rounded-lg overflow-hidden aspect-video">
                    <img
                      src={`https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/${tile.date}/250m/6/10/28.jpg`}
                      alt="NASA MODIS Terra satellite tile"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-[#0a1f14]/30" />
                    <div className="absolute bottom-1 left-1 text-[10px] text-emerald-400 glass-dark px-1.5 py-0.5 rounded">
                      {tile.label}
                    </div>
                  </div>
                  <p className="text-[9px] text-slate-600 text-right mt-0.5">© NASA GIBS / MODIS Terra</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
