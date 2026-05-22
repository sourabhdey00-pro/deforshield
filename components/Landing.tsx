"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Satellite, TreePine } from "lucide-react";
import { stats } from "@/lib/data";

function CountUp({ target, suffix, duration = 2000 }: { target: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 60;
          const stepVal = target / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += stepVal;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(parseFloat(current.toFixed(1)));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <div ref={ref} className="text-4xl font-bold text-emerald-400">
      {count}{suffix}
    </div>
  );
}

export default function Landing() {
  return (
    <section id="landing" className="relative min-h-screen flex flex-col">
      {/* Hero */}
      <div className="relative flex-1 flex items-center justify-center min-h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/2023-06-01/250m/6/10/28.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0a1f14]/80 to-[#0a1f14]" />

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-emerald-400 text-sm mb-6">
              <Satellite className="w-3.5 h-3.5" />
              <span>Live Satellite Monitoring • 1,240 Forests Tracked</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              <span className="text-emerald-400">Defor</span>Shield
              <br />
              <span className="text-2xl md:text-3xl font-semibold text-slate-300">
                AI Powered Forest Intelligence System
              </span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Satellite imagery + deep learning to detect deforestation in real-time,
              dispatch alerts to forest agencies, and guide precision afforestation efforts globally.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#dashboard"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-black font-semibold hover:bg-emerald-400 transition-colors"
              >
                Launch Dashboard <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#detection"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-emerald-400 font-semibold hover:bg-emerald-500/10 transition-colors border border-emerald-500/30"
              >
                <Play className="w-4 h-4" /> View Detection Demo
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className="glass rounded-2xl p-6 text-center hover:border-emerald-500/40 transition-colors"
            >
              <CountUp target={s.value} suffix={s.suffix} />
              <div className="text-slate-400 text-sm mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <p className="text-[10px] text-slate-600 text-right mt-1 pr-1">© NASA GIBS / MODIS Terra — Background imagery</p>

        {/* Feature pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap gap-3 justify-center mt-10"
        >
          {[
            { icon: Shield, label: "94.2% AI Accuracy" },
            { icon: Satellite, label: "10m Resolution Imagery" },
            { icon: TreePine, label: "Real-time Forest Health" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 glass rounded-full text-sm text-emerald-300">
              <Icon className="w-3.5 h-3.5" /> {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
