import React from "react";
import { AnimatePresence } from "framer-motion";
import { ViewMode } from "@/types/app";
import WebViewPanel from "./WebViewPanel";
import { ViewStatus, Link } from "@/types/app";

interface ViewState {
  id: string;
  linkId: string | null;
  status: ViewStatus;
  errorMessage?: string;
}

interface ViewGridProps {
  viewMode: ViewMode;
  views: ViewState[];
  links: Link[];
  isPlaying: boolean;
  overlayIndex: number | null;
  onShowOverlay: (index: number) => void;
  onHideOverlay: () => void;
  onStatusChange: (index: number, status: ViewStatus, error?: string) => void;
}

export default function ViewGrid({
  viewMode,
  views,
  links,
  isPlaying,
  overlayIndex,
  onShowOverlay,
  onHideOverlay,
  onStatusChange,
}: ViewGridProps) {
  const activeViews = views.slice(0, viewMode);

  const getGridClass = (mode: ViewMode) => {
    if (mode === 1) return "grid-cols-1 grid-rows-1";
    if (mode === 2) return "grid-cols-2 grid-rows-1";
    if (mode === 3) return ""; // Special layout
    if (mode === 4) return "grid-cols-2 grid-rows-2";
    return "";
  };

  const getLink = (view: ViewState) => {
    if (!view.linkId) return null;
    return links.find((l) => l.id === view.linkId) ?? null;
  };

  if (viewMode === 3) {
    return (
      <div className="w-full h-full" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "2px" }}>
        {/* Top-left large view */}
        <div style={{ gridRow: "1 / 3", gridColumn: "1 / 2" }}>
          <AnimatePresence mode="wait">
            {isPlaying && (
              <WebViewPanel
                key={`view-0`}
                index={0}
                link={getLink(activeViews[0])}
                isActive={isPlaying}
                delayMs={0}
                status={activeViews[0]?.status ?? "idle"}
                errorMessage={activeViews[0]?.errorMessage}
                showOverlay={overlayIndex === 0}
                onShowOverlay={() => onShowOverlay(0)}
                onHideOverlay={onHideOverlay}
                onStatusChange={(s, e) => onStatusChange(0, s, e)}
              />
            )}
          </AnimatePresence>
        </div>
        {/* Top-right */}
        <div style={{ gridRow: "1 / 2", gridColumn: "2 / 3" }}>
          {isPlaying && activeViews[1] && (
            <WebViewPanel
              key={`view-1`}
              index={1}
              link={getLink(activeViews[1])}
              isActive={isPlaying}
              delayMs={50}
              status={activeViews[1]?.status ?? "idle"}
              errorMessage={activeViews[1]?.errorMessage}
              showOverlay={overlayIndex === 1}
              onShowOverlay={() => onShowOverlay(1)}
              onHideOverlay={onHideOverlay}
              onStatusChange={(s, e) => onStatusChange(1, s, e)}
            />
          )}
        </div>
        {/* Bottom-right */}
        <div style={{ gridRow: "2 / 3", gridColumn: "2 / 3" }}>
          {isPlaying && activeViews[2] && (
            <WebViewPanel
              key={`view-2`}
              index={2}
              link={getLink(activeViews[2])}
              isActive={isPlaying}
              delayMs={100}
              status={activeViews[2]?.status ?? "idle"}
              errorMessage={activeViews[2]?.errorMessage}
              showOverlay={overlayIndex === 2}
              onShowOverlay={() => onShowOverlay(2)}
              onHideOverlay={onHideOverlay}
              onStatusChange={(s, e) => onStatusChange(2, s, e)}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full grid ${getGridClass(viewMode)}`}
      style={{ gap: "2px" }}
    >
      {activeViews.map((view, index) => (
        <WebViewPanel
          key={`view-${index}`}
          index={index}
          link={getLink(view)}
          isActive={isPlaying}
          delayMs={index * 50}
          status={view.status}
          errorMessage={view.errorMessage}
          showOverlay={overlayIndex === index}
          onShowOverlay={() => onShowOverlay(index)}
          onHideOverlay={onHideOverlay}
          onStatusChange={(s, e) => onStatusChange(index, s, e)}
        />
      ))}
    </div>
  );
}
