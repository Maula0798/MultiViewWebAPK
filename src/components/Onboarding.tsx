import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight } from "lucide-react";

interface OnboardingProps {
  onComplete: () => void;
  onStartAddingLinks: () => void;
}

export default function Onboarding({ onComplete, onStartAddingLinks }: OnboardingProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "#0A0E14" }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,255,0.04) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 w-full max-w-lg mx-6"
      >
        {/* Header glow */}
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full blur-3xl pointer-events-none"
          style={{ background: "rgba(0,217,255,0.08)" }}
        />

        {/* Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                background: "rgba(0,217,255,0.08)",
                border: "1px solid rgba(0,217,255,0.2)",
                color: "#00D9FF",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              MULTIVIEW HUD v1.0
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-bold mb-3"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#E6EDF3",
              textShadow: "0 0 30px rgba(0,217,255,0.2)",
            }}
          >
            MULTI-VIEW
            <br />
            <span style={{ color: "#00D9FF" }}>MONITOR</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm leading-relaxed"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
          >
            Monitor up to 4 web sources simultaneously.
            <br />
            Perfect for traders, analysts, and live event tracking.
          </motion.p>
        </div>

        {/* Feature grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 gap-3 mb-8"
        >
          {[
            { label: "Split 1–4 views", sub: "Flexible grid layouts" },
            { label: "Live status", sub: "Per-view indicators" },
            { label: "Link manager", sub: "Drag-and-drop order" },
            { label: "Instant reload", sub: "Per-view controls" },
          ].map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.07 }}
              className="rounded px-4 py-3"
              style={{
                background: "rgba(0,217,255,0.04)",
                border: "1px solid rgba(0,217,255,0.12)",
              }}
            >
              <p
                className="text-sm font-medium"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#E6EDF3" }}
              >
                {f.label}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
              >
                {f.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            onComplete();
            onStartAddingLinks();
          }}
          className="w-full py-4 rounded flex items-center justify-center gap-3 text-base font-bold"
          style={{
            background: "linear-gradient(135deg, #0066FF, #00D9FF)",
            color: "#E6EDF3",
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: "0.1em",
            boxShadow: "0 0 40px rgba(0,217,255,0.35), 0 4px 20px rgba(0,102,255,0.35)",
          }}
        >
          GET STARTED
          <ChevronRight size={20} />
        </motion.button>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          onClick={onComplete}
          className="w-full py-3 text-sm mt-2 transition-colors"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#E6EDF3")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#8B949E")}
        >
          Skip intro
        </motion.button>
      </motion.div>
    </div>
  );
}
