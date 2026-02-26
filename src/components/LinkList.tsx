import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, Edit2, Trash2, Globe, Plus, Play } from "lucide-react";
import { Link } from "@/types/app";

interface LinkListProps {
  links: Link[];
  onPlay: () => void;
  onAdd: () => void;
  onEdit: (link: Link) => void;
  onDelete: (id: string) => void;
  onReorder: (links: Link[]) => void;
}

export default function LinkList({
  links,
  onPlay,
  onAdd,
  onEdit,
  onDelete,
  onReorder,
}: LinkListProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [contextMenu, setContextMenu] = useState<{ linkId: string; x: number; y: number } | null>(
    null
  );

  const sorted = [...links].sort((a, b) => a.order - b.order);

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setOverIndex(index);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setOverIndex(null);
      return;
    }
    const newLinks = [...sorted];
    const [moved] = newLinks.splice(dragIndex, 1);
    newLinks.splice(dropIndex, 0, moved);
    const reordered = newLinks.map((l, i) => ({ ...l, order: i }));
    onReorder(reordered);
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleContextMenu = (e: React.MouseEvent, linkId: string) => {
    e.preventDefault();
    setContextMenu({ linkId, x: e.clientX, y: e.clientY });
  };

  const closeContext = () => setContextMenu(null);

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: "#0A0E14" }}
      onClick={() => closeContext()}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{ borderColor: "#1C2633" }}
      >
        <div>
          <h1
            className="text-2xl font-bold tracking-widest"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: "#00D9FF" }}
          >
            MULTIVIEW
          </h1>
          <p
            className="text-xs mt-0.5"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
          >
            {links.length} link{links.length !== 1 ? "s" : ""} configured
          </p>
        </div>
        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium transition-all"
          style={{
            background: "rgba(0,217,255,0.08)",
            border: "1px solid #00D9FF",
            color: "#00D9FF",
            fontFamily: "'Space Grotesk', sans-serif",
            boxShadow: "0 0 10px rgba(0,217,255,0.1)",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "rgba(0,217,255,0.15)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "rgba(0,217,255,0.08)")
          }
        >
          <Plus size={15} />
          Add Link
        </button>
      </div>

      {/* Link list */}
      <div className="flex-1 overflow-y-auto px-4 py-3">
        {sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-full gap-6 py-16"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(0,217,255,0.06)",
                border: "1px solid rgba(0,217,255,0.2)",
              }}
            >
              <Globe size={36} style={{ color: "#00D9FF", opacity: 0.5 }} />
            </div>
            <div className="text-center space-y-2">
              <p
                className="text-base font-bold"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#E6EDF3" }}
              >
                No links yet
              </p>
              <p
                className="text-sm max-w-xs"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#8B949E" }}
              >
                Add up to 4 URLs to monitor them simultaneously in multi-view mode.
              </p>
            </div>
            <div
              className="rounded px-4 py-3 text-xs space-y-1.5 w-full max-w-xs"
              style={{
                background: "rgba(0,217,255,0.04)",
                border: "1px solid rgba(0,217,255,0.15)",
                fontFamily: "'Fira Code', monospace",
                color: "#8B949E",
              }}
            >
              <p style={{ color: "#00D9FF" }}>// Example links:</p>
              <p>https://tradingview.com</p>
              <p>https://finance.yahoo.com</p>
              <p>https://bloomberg.com</p>
            </div>
            <button
              onClick={onAdd}
              className="flex items-center gap-2 px-6 py-3 rounded text-sm font-medium"
              style={{
                background: "linear-gradient(135deg, #0066FF, #00D9FF)",
                color: "#E6EDF3",
                fontFamily: "'Space Grotesk', sans-serif",
                boxShadow: "0 0 20px rgba(0,217,255,0.3)",
              }}
            >
              <Plus size={16} />
              Add First Link
            </button>
          </motion.div>
        ) : (
          <div className="space-y-2">
            {sorted.map((link, index) => (
              <motion.div
                key={link.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ delay: index * 0.05 }}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                onContextMenu={(e) => handleContextMenu(e, link.id)}
                className="flex items-center gap-3 px-3 py-3 rounded group cursor-pointer transition-all"
                style={{
                  background:
                    overIndex === index && dragIndex !== index
                      ? "rgba(0,217,255,0.08)"
                      : "rgba(255,255,255,0.02)",
                  border: `1px solid ${
                    overIndex === index && dragIndex !== index
                      ? "#00D9FF"
                      : "rgba(255,255,255,0.05)"
                  }`,
                  opacity: dragIndex === index ? 0.4 : 1,
                }}
              >
                {/* Drag handle */}
                <div
                  className="cursor-grab active:cursor-grabbing opacity-30 group-hover:opacity-70 transition-opacity"
                  style={{ color: "#8B949E" }}
                >
                  <GripVertical size={16} />
                </div>

                {/* Index badge */}
                <div
                  className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{
                    background: "rgba(0,217,255,0.1)",
                    border: "1px solid rgba(0,217,255,0.3)",
                    color: "#00D9FF",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {index + 1}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-medium truncate"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: "#E6EDF3" }}
                  >
                    {link.title}
                  </p>
                  <p
                    className="text-xs truncate mt-0.5"
                    style={{ fontFamily: "'Fira Code', monospace", color: "#8B949E" }}
                  >
                    {link.url}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(link);
                    }}
                    className="p-1.5 rounded transition-all"
                    style={{ color: "#8B949E" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#00D9FF";
                      e.currentTarget.style.background = "rgba(0,217,255,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#8B949E";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(link.id);
                    }}
                    className="p-1.5 rounded transition-all"
                    style={{ color: "#8B949E" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#FF006E";
                      e.currentTarget.style.background = "rgba(255,0,110,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "#8B949E";
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Play button */}
      {links.length > 0 && (
        <div className="p-4 border-t" style={{ borderColor: "#1C2633" }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onPlay}
            className="w-full py-4 rounded flex items-center justify-center gap-3 text-base font-bold transition-all"
            style={{
              background: "linear-gradient(135deg, #0066FF, #00D9FF)",
              color: "#E6EDF3",
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.1em",
              boxShadow: "0 0 30px rgba(0,217,255,0.3), 0 4px 15px rgba(0,102,255,0.3)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 40px rgba(0,217,255,0.5), 0 4px 20px rgba(0,102,255,0.4)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow =
                "0 0 30px rgba(0,217,255,0.3), 0 4px 15px rgba(0,102,255,0.3)")
            }
          >
            <Play size={20} fill="currentColor" />
            LAUNCH MULTIVIEW
          </motion.button>
        </div>
      )}

      {/* Context menu */}
      <AnimatePresence>
        {contextMenu && (
          <>
            <div className="fixed inset-0 z-40" onClick={closeContext} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed z-50 rounded overflow-hidden py-1"
              style={{
                left: contextMenu.x,
                top: contextMenu.y,
                background: "#0D1117",
                border: "1px solid #1C2633",
                boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
                minWidth: 160,
              }}
            >
              {[
                {
                  icon: Edit2,
                  label: "Edit",
                  onClick: () => {
                    const link = links.find((l) => l.id === contextMenu.linkId);
                    if (link) onEdit(link);
                    closeContext();
                  },
                  color: "#E6EDF3",
                },
                {
                  icon: Trash2,
                  label: "Delete",
                  onClick: () => {
                    onDelete(contextMenu.linkId);
                    closeContext();
                  },
                  color: "#FF006E",
                },
              ].map((item) => (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors text-left"
                  style={{
                    color: item.color,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  <item.icon size={14} />
                  {item.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
