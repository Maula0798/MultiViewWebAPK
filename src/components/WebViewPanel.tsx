import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, AlertTriangle, Wifi, RotateCcw, X } from "lucide-react";
import { ViewStatus, Link } from "@/types/app";

interface WebViewPanelProps {
  index: number;
  link: Link | null;
  isActive: boolean;
  delayMs: number;
  onStatusChange: (status: ViewStatus, error?: string) => void;
  status: ViewStatus;
  errorMessage?: string;
  showOverlay: boolean;
  onShowOverlay: () => void;
  onHideOverlay: () => void;
}

export default function WebViewPanel({
  index,
  link,
  isActive,
  delayMs,
  onStatusChange,
  status,
  errorMessage,
  showOverlay,
  onShowOverlay,
  onHideOverlay,
}: WebViewPanelProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loadKey, setLoadKey] = useState(0);
  const [retryCountdown, setRetryCountdown] = useState<number | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const crashReloadRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startCountdown = useCallback(() => {
    setRetryCountdown(5);
    countdownRef.current = setInterval(() => {
      setRetryCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(countdownRef.current!);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  }, []);

  const reload = useCallback(() => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setRetryCountdown(null);
    onStatusChange("loading");
    setLoadKey((k) => k + 1);
  }, [onStatusChange]);

  useEffect(() => {
    if (!isActive || !link) return;
    const timer = setTimeout(() => {
      onStatusChange("loading");
      setLoadKey((k) => k + 1);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [isActive, link?.url, delayMs]);

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
      if (crashReloadRef.current) clearTimeout(crashReloadRef.current);
    };
  }, []);

  const getBorderColor = () => {
    if (status === "loading") return "#00D9FF";
    if (status === "loaded") return "#00FF88";
    if (status === "error") return "#FF006E";
    return "#1C2633";
  };

  const getGlowColor = () => {
    if (status === "loading") return "rgba(0,217,255,0.25)";
    if (status === "loaded") return "rgba(0,255,136,0.2)";
    if (status === "error") return "rgba(255,0,110,0.25)";
    return "transparent";
  };

  const viewLabel = `VIEW_${index + 1}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delayMs / 1000, duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col overflow-hidden h-full"
      style={{
        border: `1px solid ${getBorderColor()}`,
        boxShadow: status !== "idle" ? `0 0 12px ${getGlowColor()}, inset 0 0 8px ${getGlowColor()}` : "none",
        transition: "border-color 0.15s, box-shadow 0.15s",
        background: "#0A0E14",
      }}
      onClick={() => {
        if (!showOverlay) onShowOverlay();
      }}
    >
      {/* Status indicator bar */}
      <div
        className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-2 py-1"
        style={{
          background: "rgba(10,14,20,0.85)",
          borderBottom: `1px solid ${getBorderColor()}30`,
        }}
      >
        <span
          className="text-xs font-bold tracking-wider"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: getBorderColor() }}
        >
          {viewLabel}
        </span>
        <div className="flex items-center gap-1.5">
          <StatusDot status={status} />
          {status !== "idle" && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                reload();
              }}
              className="p-0.5 rounded transition-colors"
              style={{ color: "#8B949E" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#00D9FF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#8B949E")}
            >
              <RefreshCw size={11} />
            </button>
          )}
        </div>
      </div>

      {/* Iframe */}
      {link && status !== "idle" && (
        <iframe
          key={loadKey}
          ref={iframeRef}
          src={link.url}
          className="flex-1 w-full mt-6"
          style={{ border: "none", height: "calc(100% - 24px)" }}
          title={link.title}
          onLoad={() => onStatusChange("loaded")}
          onError={() => {
            onStatusChange("error", "Failed to load page");
            startCountdown();
          }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          allow="accelerometer; autoplay; clipboard-read; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      )}

      {/* Scan-line loading overlay */}
      {status === "loading" && <ScanlineOverlay />}

      {/* Idle state */}
      {(!link || status === "idle") && (
        <div className="flex-1 flex flex-col items-center justify-center gap-2 mt-6">
          <div
            className="text-xs font-bold tracking-widest"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: "#1C2633" }}
          >
            {viewLabel}
          </div>
          <div
            className="text-xs"
            style={{ fontFamily: "'Fira Code', monospace", color: "#1C2633" }}
          >
            {link ? "standby..." : "no_source"}
          </div>
        </div>
      )}

      {/* Error state */}
      {status === "error" && (
        <div className="absolute inset-0 mt-6 flex flex-col items-center justify-center gap-3 px-4">
          <motion.div
            animate={{ x: [0, -3, 3, -3, 3, 0] }}
            transition={{ duration: 0.5, repeat: 1 }}
          >
            <AlertTriangle size={28} style={{ color: "#FF006E" }} />
          </motion.div>
          <div className="text-center space-y-1">
            <p
              className="text-xs font-bold"
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#FF006E" }}
            >
              CONNECTION_ERROR
            </p>
            <p
              className="text-xs"
              style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
            >
              {errorMessage || "Unable to load resource"}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              reload();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-all"
            style={{
              background: "rgba(255,0,110,0.1)",
              border: "1px solid #FF006E",
              color: "#FF006E",
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            <RotateCcw size={12} />
            Retry {retryCountdown !== null ? `(${retryCountdown})` : ""}
          </button>
        </div>
      )}

      {/* Per-view overlay */}
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3"
            style={{ background: "rgba(10,14,20,0.7)", backdropFilter: "blur(2px)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <p
              className="text-sm font-bold tracking-widest"
              style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D9FF" }}
            >
              {viewLabel}
            </p>
            {link && (
              <p
                className="text-xs text-center px-4 truncate max-w-full"
                style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
              >
                {link.url}
              </p>
            )}
            <div className="flex gap-2">
              <button
                onClick={reload}
                className="flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium transition-all"
                style={{
                  background: "rgba(0,217,255,0.1)",
                  border: "1px solid #00D9FF",
                  color: "#00D9FF",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <RefreshCw size={12} />
                Reload
              </button>
              <button
                onClick={onHideOverlay}
                className="flex items-center gap-1.5 px-3 py-2 rounded text-xs font-medium transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#8B949E",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <X size={12} />
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function StatusDot({ status }: { status: ViewStatus }) {
  if (status === "loading") {
    return (
      <motion.div
        className="w-2 h-2 rounded-full"
        style={{ background: "#00D9FF" }}
        animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    );
  }
  if (status === "loaded") {
    return (
      <div
        className="w-2 h-2 rounded-full"
        style={{ background: "#00FF88", boxShadow: "0 0 4px #00FF88" }}
      />
    );
  }
  if (status === "error") {
    return (
      <motion.div
        className="w-2 h-2 rounded-full"
        style={{ background: "#FF006E" }}
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 0.8, repeat: Infinity }}
      />
    );
  }
  return <div className="w-2 h-2 rounded-full" style={{ background: "#1C2633" }} />;
}

function ScanlineOverlay() {
  return (
    <div className="absolute inset-0 mt-6 pointer-events-none overflow-hidden z-10">
      <motion.div
        className="absolute left-0 right-0 h-24"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(0,217,255,0.06), rgba(0,217,255,0.12), rgba(0,217,255,0.06), transparent)",
        }}
        initial={{ top: "-100px" }}
        animate={{ top: "110%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 0.5,
          ease: "linear",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,217,255,0.015) 2px, rgba(0,217,255,0.015) 4px)",
        }}
      />
    </div>
  );
}
