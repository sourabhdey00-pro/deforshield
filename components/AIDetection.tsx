"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanSearch, Layers, AlertTriangle, CheckCircle, Eye, EyeOff } from "lucide-react";

const BEFORE_IMG = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/2023-01-15/250m/6/10/28.jpg";
const AFTER_IMG = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/2023-08-15/250m/6/10/28.jpg";

const detections = [
  { label: "Primary forest cleared", x: 25, y: 20, w: 30, h: 22 },
  { label: "Edge fragmentation", x: 58, y: 50, w: 22, h: 18 },
  { label: "Road incursion", x: 10, y: 55, w: 18, h: 12 },
];

export default function AIDetection() {
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);
  const [heatmap, setHeatmap] = useState(false);

  const runDetection = () => {
    if (scanning || done) return;
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
    }, 2200);
  };

  const reset = () => {
    setDone(false);
    setScanning(false);
    setHeatmap(false);
  };

  return (
    <section id="detection" className="min-h-screen py-20 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-emerald-400 text-sm mb-3">
            <ScanSearch className="w-4 h-4" /> AI Detection Engine
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Satellite Change Detection</h2>
          <p className="text-slate-400 mt-2 max-w-xl mx-auto">
            CNN model analyzes before/after imagery to identify deforestation events with 94.2% accuracy.
          </p>
        </div>

        {/* Before / After */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Before */}
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-4 py-2 border-b border-emerald-500/20 flex items-center gap-2 text-sm text-slate-300 font-medium">
              <CheckCircle className="w-4 h-4 text-emerald-400" /> Before — Baseline (Jan 2023)
            </div>
            <div className="relative aspect-video">
              <img src={BEFORE_IMG} alt="Before" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-emerald-900/10" />
              <div className="absolute bottom-2 right-2 glass-dark px-2 py-1 rounded text-xs text-emerald-400">
                NDVI: 0.82 — Dense canopy
              </div>
            </div>
            <p className="text-[10px] text-slate-600 text-right px-3 py-1">© NASA GIBS / MODIS Terra</p>
          </div>

          {/* After */}
          <div className="glass rounded-2xl overflow-hidden">
            <div className="px-4 py-2 border-b border-red-500/20 flex items-center gap-2 text-sm text-slate-300 font-medium">
              <AlertTriangle className="w-4 h-4 text-red-400" /> After — Current (Dec 2023)
            </div>
            <div className="relative aspect-video">
              <img src={AFTER_IMG} alt="After" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-red-900/5" />

              {/* Scan line */}
              <AnimatePresence>
                {scanning && (
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-emerald-400/80 z-20 shadow-[0_0_12px_#10b981]"
                    initial={{ top: 0 }}
                    animate={{ top: "100%" }}
                    transition={{ duration: 2, ease: "linear" }}
                  />
                )}
              </AnimatePresence>

              {/* Bounding boxes */}
              {done &&
                detections.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.15 }}
                    className="absolute border-2 border-red-500"
                    style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.w}%`, height: `${d.h}%` }}
                  >
                    <span className="absolute -top-5 left-0 text-[10px] text-red-400 bg-red-500/20 px-1 rounded whitespace-nowrap">
                      {d.label}
                    </span>
                  </motion.div>
                ))}

              {/* Heatmap overlay */}
              {done && heatmap && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-10 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 35% 25% at 40% 30%, rgba(239,68,68,0.55) 0%, transparent 70%), radial-gradient(ellipse 25% 20% at 69% 59%, rgba(239,68,68,0.45) 0%, transparent 70%), radial-gradient(ellipse 20% 15% at 19% 61%, rgba(239,68,68,0.4) 0%, transparent 70%)",
                  }}
                />
              )}

              <div className="absolute bottom-2 right-2 glass-dark px-2 py-1 rounded text-xs text-red-400">
                NDVI: 0.41 — Degraded
              </div>
            </div>
            <p className="text-[10px] text-slate-600 text-right px-3 py-1">© NASA GIBS / MODIS Terra</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={runDetection}
            disabled={scanning || done}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              done
                ? "bg-slate-700 text-slate-400 cursor-not-allowed"
                : "bg-emerald-500 text-black hover:bg-emerald-400"
            }`}
          >
            <ScanSearch className="w-4 h-4" />
            {scanning ? "Scanning..." : done ? "Detection Complete" : "Run AI Detection"}
          </motion.button>

          {done && (
            <>
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.04 }}
                onClick={() => setHeatmap(!heatmap)}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-red-500/30 text-red-400 font-semibold hover:bg-red-500/10 transition-all"
              >
                {heatmap ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {heatmap ? "Hide Heatmap" : "Show Heatmap"}
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.04 }}
                onClick={reset}
                className="px-6 py-3 rounded-xl glass text-slate-400 hover:text-white transition-all font-semibold"
              >
                Reset
              </motion.button>
            </>
          )}
        </div>

        {/* Results */}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <div className="text-xl font-bold text-red-400">Deforestation Detected</div>
                  <div className="text-slate-400 text-sm">Amazon Basin — Pará State, Brazil</div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "AI Confidence", value: "94.2%", color: "text-emerald-400" },
                  { label: "Area Impacted", value: "12.4 ha", color: "text-red-400" },
                  { label: "Tree Loss", value: "23%", color: "text-amber-400" },
                  { label: "Carbon Impact", value: "~840 t CO₂", color: "text-orange-400" },
                ].map((r) => (
                  <div key={r.label} className="glass rounded-xl p-4 text-center">
                    <div className={`text-2xl font-bold ${r.color}`}>{r.value}</div>
                    <div className="text-slate-400 text-xs mt-1">{r.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="glass rounded-xl p-4 text-sm">
                  <div className="font-semibold text-white mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-emerald-400" /> Detection Classes
                  </div>
                  {detections.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 py-1 text-slate-300 text-xs">
                      <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                      {d.label}
                    </div>
                  ))}
                </div>
                <div className="glass rounded-xl p-4 text-sm">
                  <div className="font-semibold text-white mb-2">Recommended Actions</div>
                  {[
                    "Alert Pará state environmental agency",
                    "Schedule follow-up satellite pass in 48h",
                    "Flag zone for afforestation planning",
                  ].map((a, i) => (
                    <div key={i} className="flex items-center gap-2 py-1 text-slate-300 text-xs">
                      <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" /> {a}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
