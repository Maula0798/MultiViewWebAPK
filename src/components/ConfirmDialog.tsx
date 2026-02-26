import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmColor?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmColor = "#FF006E",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backdropFilter: "blur(6px)", background: "rgba(10,14,20,0.8)" }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="w-full max-w-sm mx-4 rounded-lg overflow-hidden"
            style={{
              background: "#0D1117",
              border: `1px solid ${confirmColor}40`,
              boxShadow: `0 0 30px ${confirmColor}20`,
            }}
          >
            <div className="px-6 py-5">
              <h3
                className="text-base font-bold tracking-wider mb-2"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#E6EDF3" }}
              >
                {title}
              </h3>
              <p
                className="text-sm"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
              >
                {message}
              </p>
            </div>
            <div
              className="flex gap-3 px-6 py-4 border-t"
              style={{ borderColor: "#1C2633" }}
            >
              <button
                onClick={onCancel}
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
                {cancelLabel}
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-2.5 rounded text-sm font-bold transition-all"
                style={{
                  background: `${confirmColor}15`,
                  border: `1px solid ${confirmColor}`,
                  color: confirmColor,
                  fontFamily: "'Space Grotesk', sans-serif",
                  boxShadow: `0 0 12px ${confirmColor}20`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${confirmColor}25`;
                  e.currentTarget.style.boxShadow = `0 0 20px ${confirmColor}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = `${confirmColor}15`;
                  e.currentTarget.style.boxShadow = `0 0 12px ${confirmColor}20`;
                }}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
