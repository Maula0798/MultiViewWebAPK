import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, AlertCircle } from "lucide-react";
import { Link } from "@/types/app";
import { generateId } from "@/lib/storage";

interface AddLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (link: Link) => void;
  editLink?: Link | null;
  nextOrder: number;
}

function isValidUrl(url: string): boolean {
  try {
    const u = new URL(url.startsWith("http") ? url : `https://${url}`);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export default function AddLinkModal({
  isOpen,
  onClose,
  onSave,
  editLink,
  nextOrder,
}: AddLinkModalProps) {
  const [title, setTitle] = useState(editLink?.title ?? "");
  const [url, setUrl] = useState(editLink?.url ?? "");
  const [urlError, setUrlError] = useState("");

  React.useEffect(() => {
    if (isOpen) {
      setTitle(editLink?.title ?? "");
      setUrl(editLink?.url ?? "");
      setUrlError("");
    }
  }, [isOpen, editLink]);

  const handleSave = () => {
    if (!url.trim()) {
      setUrlError("URL is required");
      return;
    }
    const normalized = url.startsWith("http") ? url : `https://${url}`;
    if (!isValidUrl(normalized)) {
      setUrlError("Please enter a valid URL");
      return;
    }
    setUrlError("");
    const link: Link = {
      id: editLink?.id ?? generateId(),
      title: title.trim() || normalized,
      url: normalized,
      order: editLink?.order ?? nextOrder,
    };
    onSave(link);
    onClose();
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
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="w-full max-w-md mx-4 rounded-lg overflow-hidden"
            style={{
              background: "#0D1117",
              border: "1px solid #00D9FF",
              boxShadow: "0 0 30px rgba(0,217,255,0.15), 0 0 60px rgba(0,217,255,0.05)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#1C2633]">
              <h2
                className="text-lg font-bold tracking-wider"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D9FF" }}
              >
                {editLink ? "// EDIT_LINK" : "// ADD_LINK"}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded transition-colors hover:bg-white/5"
                style={{ color: "#8B949E" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 space-y-5">
              {/* Title */}
              <div className="space-y-2">
                <label
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
                >
                  Label
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Trading Dashboard"
                  className="w-full px-3 py-2.5 rounded text-sm outline-none transition-all"
                  style={{
                    background: "#0A0E14",
                    border: "1px solid #1C2633",
                    color: "#E6EDF3",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = "#00D9FF")}
                  onBlur={(e) => (e.currentTarget.style.borderColor = "#1C2633")}
                />
              </div>

              {/* URL */}
              <div className="space-y-2">
                <label
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
                >
                  URL <span style={{ color: "#00D9FF" }}>*</span>
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      setUrlError("");
                    }}
                    placeholder="https://example.com"
                    className="w-full px-3 py-2.5 rounded text-sm outline-none transition-all pr-10"
                    style={{
                      background: "#0A0E14",
                      border: `1px solid ${urlError ? "#FF006E" : "#1C2633"}`,
                      color: "#E6EDF3",
                      fontFamily: "'Fira Code', monospace",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor = urlError ? "#FF006E" : "#00D9FF")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor = urlError ? "#FF006E" : "#1C2633")
                    }
                    onKeyDown={(e) => e.key === "Enter" && handleSave()}
                  />
                  <ExternalLink
                    size={14}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                    style={{ color: "#8B949E" }}
                  />
                </div>
                {urlError && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 text-xs"
                    style={{ color: "#FF006E", fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    <AlertCircle size={12} />
                    {urlError}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 px-6 py-4 border-t border-[#1C2633]">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded text-sm font-medium transition-all"
                style={{
                  background: "transparent",
                  border: "1px solid #1C2633",
                  color: "#8B949E",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#8B949E";
                  e.currentTarget.style.color = "#E6EDF3";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#1C2633";
                  e.currentTarget.style.color = "#8B949E";
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2.5 rounded text-sm font-medium transition-all"
                style={{
                  background: "linear-gradient(135deg, #0066FF, #00D9FF)",
                  border: "none",
                  color: "#E6EDF3",
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: "0 0 16px rgba(0,217,255,0.25)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 24px rgba(0,217,255,0.45)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = "0 0 16px rgba(0,217,255,0.25)")
                }
              >
                {editLink ? "Update" : "Save Link"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
