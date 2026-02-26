import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

interface AdBannerProps {
  enabled: boolean;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function AdBanner({ enabled, collapsed, onToggleCollapse }: AdBannerProps) {
  if (!enabled) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={false}
        animate={{ height: collapsed ? "12px" : "50px" }}
        transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
        className="relative overflow-hidden flex-shrink-0"
        style={{
          background: "#0D1117",
          borderTop: "1px solid #00D9FF",
        }}
      >
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center h-full gap-3"
          >
            <div
              className="flex items-center gap-2 text-xs"
              style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
            >
              <span
                className="px-2 py-0.5 rounded text-xs"
                style={{
                  background: "rgba(0,217,255,0.08)",
                  border: "1px solid rgba(0,217,255,0.2)",
                  color: "#00D9FF",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "10px",
                }}
              >
                AD
              </span>
              <span>Advertisement — Unity Ads Banner</span>
            </div>
          </motion.div>
        )}
        {/* Collapse toggle */}
        <button
          onClick={onToggleCollapse}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded transition-colors"
          style={{ color: "#8B949E" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#00D9FF")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#8B949E")}
        >
          {collapsed ? <ChevronUp size={10} /> : <ChevronDown size={10} />}
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
