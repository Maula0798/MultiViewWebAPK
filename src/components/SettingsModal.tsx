import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Monitor, Bell, BellOff, Lock, Unlock, Volume2, VolumeX } from "lucide-react";
import { AppState } from "@/types/app";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  appState: AppState;
  onUpdate: (state: AppState) => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  appState,
  onUpdate,
}: SettingsModalProps) {
  const toggle = (key: keyof AppState) => {
    onUpdate({ ...appState, [key]: !appState[key] });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backdropFilter: "blur(8px)", background: "rgba(10,14,20,0.85)" }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="w-full max-w-sm mx-4 rounded-lg overflow-hidden"
            style={{
              background: "#0D1117",
              border: "1px solid #00D9FF",
              boxShadow: "0 0 30px rgba(0,217,255,0.15)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: "#1C2633" }}
            >
              <h2
                className="text-sm font-bold tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D9FF" }}
              >
                // SETTINGS
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded transition-colors hover:bg-white/5"
                style={{ color: "#8B949E" }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Settings */}
            <div className="px-5 py-4 space-y-1">
              {/* Section: Display */}
              <p
                className="text-xs font-medium tracking-widest uppercase mb-3 pt-1"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#8B949E" }}
              >
                Display
              </p>

              <SettingRow
                icon={appState.orientationLock ? Lock : Unlock}
                label="Orientation Lock"
                description="Lock screen to landscape"
                value={appState.orientationLock}
                onToggle={() => toggle("orientationLock")}
              />

              {/* Section: Ads */}
              <p
                className="text-xs font-medium tracking-widest uppercase mb-3 pt-4"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#8B949E" }}
              >
                Advertisements
              </p>

              <SettingRow
                icon={appState.adsEnabled ? Bell : BellOff}
                label="Enable Ads"
                description="Show advertisements"
                value={appState.adsEnabled}
                onToggle={() => toggle("adsEnabled")}
              />

              <SettingRow
                icon={Monitor}
                label="Banner Ads"
                description="Persistent bottom banner"
                value={appState.bannerEnabled}
                onToggle={() => toggle("bannerEnabled")}
                disabled={!appState.adsEnabled}
              />

              <SettingRow
                icon={appState.interstitialEnabled ? Volume2 : VolumeX}
                label="Interstitial Ads"
                description="Full-screen ads on play"
                value={appState.interstitialEnabled}
                onToggle={() => toggle("interstitialEnabled")}
                disabled={!appState.adsEnabled}
              />
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t" style={{ borderColor: "#1C2633" }}>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded text-sm font-medium transition-all"
                style={{
                  background: "linear-gradient(135deg, #0066FF, #00D9FF)",
                  color: "#E6EDF3",
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: "0 0 16px rgba(0,217,255,0.2)",
                }}
              >
                Apply &amp; Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SettingRowProps {
  icon: React.ElementType;
  label: string;
  description: string;
  value: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

function SettingRow({ icon: Icon, label, description, value, onToggle, disabled }: SettingRowProps) {
  return (
    <div
      className={`flex items-center justify-between py-3 px-3 rounded transition-colors ${disabled ? "opacity-40" : ""}`}
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      <div className="flex items-center gap-3">
        <Icon size={16} style={{ color: value && !disabled ? "#00D9FF" : "#8B949E" }} />
        <div>
          <p
            className="text-sm font-medium"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#E6EDF3" }}
          >
            {label}
          </p>
          <p
            className="text-xs"
            style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
          >
            {description}
          </p>
        </div>
      </div>
      <button
        onClick={disabled ? undefined : onToggle}
        className="w-10 h-6 rounded-full relative transition-all flex-shrink-0"
        style={{
          background: value && !disabled
            ? "linear-gradient(135deg, #0066FF, #00D9FF)"
            : "#1C2633",
          boxShadow: value && !disabled ? "0 0 10px rgba(0,217,255,0.3)" : "none",
          cursor: disabled ? "not-allowed" : "pointer",
        }}
      >
        <motion.div
          className="absolute top-1 w-4 h-4 rounded-full"
          style={{ background: "#E6EDF3" }}
          animate={{ left: value ? "calc(100% - 20px)" : "4px" }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
        />
      </button>
    </div>
  );
}
