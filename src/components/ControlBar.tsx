import React from "react";
import { motion } from "framer-motion";
import { Square, Settings, LayoutGrid } from "lucide-react";
import { ViewMode } from "@/types/app";

interface ControlBarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onStop: () => void;
  onSettings: () => void;
  adBannerHeight: number;
}

export default function ControlBar({
  viewMode,
  onViewModeChange,
  onStop,
  onSettings,
  adBannerHeight,
}: ControlBarProps) {
  const viewModes: ViewMode[] = [1, 2, 3, 4];

  return (
    <div
      className="flex items-center justify-between px-4 py-2"
      style={{
        background: "#0D1117",
        borderTop: "1px solid #1C2633",
        boxShadow: "0 -4px 20px rgba(0,0,0,0.4)",
        height: "52px",
      }}
    >
      {/* Left: View mode selector */}
      <div className="flex items-center gap-1">
        <span
          className="text-xs font-medium mr-2 hidden sm:block"
          style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
        >
          VIEWS
        </span>
        <div
          className="flex rounded overflow-hidden"
          style={{ border: "1px solid #1C2633" }}
        >
          {viewModes.map((mode) => (
            <motion.button
              key={mode}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewModeChange(mode)}
              className="w-9 h-8 flex items-center justify-center text-sm font-bold transition-all"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                background:
                  viewMode === mode
                    ? "linear-gradient(135deg, #0066FF, #00D9FF)"
                    : "transparent",
                color: viewMode === mode ? "#E6EDF3" : "#8B949E",
                boxShadow:
                  viewMode === mode ? "0 0 10px rgba(0,217,255,0.3)" : "none",
                borderRight: mode < 4 ? "1px solid #1C2633" : "none",
              }}
            >
              {mode}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Center: App title */}
      <div className="flex items-center gap-2">
        <LayoutGrid size={14} style={{ color: "#00D9FF" }} />
        <span
          className="text-sm font-bold tracking-widest"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D9FF" }}
        >
          MULTIVIEW
        </span>
      </div>

      {/* Right: Stop + Settings */}
      <div className="flex items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onSettings}
          className="w-9 h-8 flex items-center justify-center rounded transition-all"
          style={{
            background: "transparent",
            border: "1px solid #1C2633",
            color: "#8B949E",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "#00D9FF";
            e.currentTarget.style.color = "#00D9FF";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "#1C2633";
            e.currentTarget.style.color = "#8B949E";
          }}
        >
          <Settings size={14} />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onStop}
          className="flex items-center gap-1.5 px-3 h-8 rounded text-xs font-bold transition-all"
          style={{
            background: "rgba(255,0,110,0.08)",
            border: "1px solid rgba(255,0,110,0.4)",
            color: "#FF006E",
            fontFamily: "'JetBrains Mono', monospace",
            boxShadow: "0 0 10px rgba(255,0,110,0.1)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255,0,110,0.15)";
            e.currentTarget.style.boxShadow = "0 0 16px rgba(255,0,110,0.25)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,0,110,0.08)";
            e.currentTarget.style.boxShadow = "0 0 10px rgba(255,0,110,0.1)";
          }}
        >
          <Square size={12} fill="currentColor" />
          STOP
        </motion.button>
      </div>
    </div>
  );
}
