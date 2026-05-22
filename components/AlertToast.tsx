"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, MapPin } from "lucide-react";

export default function AlertToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 4000);
    const hide = setTimeout(() => setVisible(false), 10000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 80, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 60, x: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-6 right-6 z-[200] max-w-sm w-full"
        >
          <div
            className="rounded-2xl p-4 shadow-2xl"
            style={{
              background: "rgba(10, 31, 20, 0.92)",
              backdropFilter: "blur(16px)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
            }}
          >
            {/* Top row */}
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ background: "rgba(239, 68, 68, 0.15)", border: "1px solid rgba(239, 68, 68, 0.3)" }}>
                <AlertTriangle className="w-4 h-4 text-red-400" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-bold tracking-widest text-red-400 uppercase">Live Alert</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                </div>
                <p className="text-white font-semibold text-sm leading-snug">
                  New deforestation detected
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <MapPin className="w-3 h-3 text-orange-400 flex-shrink-0" />
                  <span className="text-orange-300 text-xs font-medium">Amazon Basin</span>
                </div>
              </div>

              <button
                onClick={() => setVisible(false)}
                className="flex-shrink-0 text-slate-500 hover:text-slate-300 transition-colors p-0.5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Detail row */}
            <div className="mt-3 pt-3 border-t border-red-500/20 flex items-center justify-between">
              <span className="text-slate-400 text-xs">Severity: <span className="text-red-400 font-semibold">Critical</span></span>
              <a
                href="#dashboard"
                onClick={() => setVisible(false)}
                className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                View on map →
              </a>
            </div>

            {/* Progress bar (auto-dismiss timer) */}
            <motion.div
              className="mt-2 h-0.5 rounded-full"
              style={{ background: "rgba(239, 68, 68, 0.3)" }}
            >
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #ef4444, #f97316)" }}
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 6, ease: "linear" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
