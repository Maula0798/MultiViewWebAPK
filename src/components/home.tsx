import React, { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, ViewMode, AppMode, AppState, ViewStatus } from "@/types/app";
import {
  getLinks,
  saveLinks,
  getAppState,
  saveAppState,
  isFirstLaunch,
  markLaunched,
  generateId,
} from "@/lib/storage";
import Onboarding from "@/components/Onboarding";
import LinkList from "@/components/LinkList";
import ViewGrid from "@/components/ViewGrid";
import ControlBar from "@/components/ControlBar";
import AddLinkModal from "@/components/AddLinkModal";
import SettingsModal from "@/components/SettingsModal";
import ConfirmDialog from "@/components/ConfirmDialog";
import AdBanner from "@/components/AdBanner";

interface ViewState {
  id: string;
  linkId: string | null;
  status: ViewStatus;
  errorMessage?: string;
}

function buildViews(links: Link[], viewMode: ViewMode): ViewState[] {
  const sorted = [...links].sort((a, b) => a.order - b.order);
  return Array.from({ length: viewMode }, (_, i) => ({
    id: generateId(),
    linkId: sorted[i]?.id ?? null,
    status: "loading" as ViewStatus,
  }));
}

function Home() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [mode, setMode] = useState<AppMode>("list");
  const [links, setLinks] = useState<Link[]>([]);
  const [appState, setAppState] = useState<AppState>(getAppState());
  const [viewMode, setViewMode] = useState<ViewMode>(4);
  const [views, setViews] = useState<ViewState[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editLink, setEditLink] = useState<Link | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

  // Ad banner
  const [adCollapsed, setAdCollapsed] = useState(false);

  // Overlay (per-view)
  const [overlayIndex, setOverlayIndex] = useState<number | null>(null);

  // Toast
  const [toast, setToast] = useState<string | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Debounce save
  const saveDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Init
  useEffect(() => {
    const storedLinks = getLinks();
    const storedState = getAppState();
    setLinks(storedLinks);
    setAppState(storedState);
    setViewMode(storedState.lastViewMode);

    if (isFirstLaunch()) {
      setShowOnboarding(true);
      markLaunched();
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  const debouncedSaveLinks = useCallback((newLinks: Link[]) => {
    if (saveDebounceRef.current) clearTimeout(saveDebounceRef.current);
    saveDebounceRef.current = setTimeout(() => {
      saveLinks(newLinks);
    }, 300);
  }, []);

  const handleUpdateAppState = useCallback((newState: AppState) => {
    setAppState(newState);
    saveAppState(newState);
  }, []);

  const handleAddLink = (link: Link) => {
    const newLinks = editLink
      ? links.map((l) => (l.id === link.id ? link : l))
      : [...links, link];
    setLinks(newLinks);
    debouncedSaveLinks(newLinks);
    setEditLink(null);
  };

  const handleDeleteLink = (id: string) => {
    setShowDeleteConfirm(id);
  };

  const confirmDelete = () => {
    if (!showDeleteConfirm) return;
    const newLinks = links.filter((l) => l.id !== showDeleteConfirm);
    setLinks(newLinks);
    debouncedSaveLinks(newLinks);
    setShowDeleteConfirm(null);
  };

  const handleReorder = (reordered: Link[]) => {
    setLinks(reordered);
    debouncedSaveLinks(reordered);
  };

  const handlePlay = () => {
    const newViews = buildViews(links, viewMode);
    setViews(newViews);
    setIsPlaying(true);
    setMode("play");
    setOverlayIndex(null);
    const newState = { ...appState, lastViewMode: viewMode };
    handleUpdateAppState(newState);
  };

  const handleStop = () => {
    setShowStopConfirm(true);
  };

  const confirmStop = () => {
    setIsPlaying(false);
    setMode("list");
    setViews([]);
    setShowStopConfirm(false);
    setOverlayIndex(null);
  };

  const handleViewModeChange = (newMode: ViewMode) => {
    setViewMode(newMode);
    if (isPlaying) {
      const sorted = [...links].sort((a, b) => a.order - b.order);
      const newViews: ViewState[] = Array.from({ length: newMode }, (_, i) => {
        const existing = views[i];
        if (existing) return existing;
        return {
          id: generateId(),
          linkId: sorted[i]?.id ?? null,
          status: "loading" as ViewStatus,
        };
      });
      setViews(newViews);
    }
    const newState = { ...appState, lastViewMode: newMode };
    handleUpdateAppState(newState);
  };

  const handleStatusChange = (index: number, status: ViewStatus, error?: string) => {
    setViews((prev) =>
      prev.map((v, i) =>
        i === index ? { ...v, status, errorMessage: error } : v
      )
    );
  };

  return (
    <div
      className="flex flex-col w-full h-screen overflow-hidden"
      style={{ background: "#0A0E14" }}
    >
      {/* Background texture */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(45deg, rgba(0,217,255,0.02) 1px, transparent 1px), linear-gradient(-45deg, rgba(0,217,255,0.02) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
          zIndex: 0,
        }}
      />

      {/* Onboarding */}
      <AnimatePresence>
        {showOnboarding && (
          <Onboarding
            onComplete={() => setShowOnboarding(false)}
            onStartAddingLinks={() => {
              setShowOnboarding(false);
              setShowAddModal(true);
            }}
          />
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 flex flex-col flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {mode === "list" ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="flex-1 overflow-hidden"
            >
              <LinkList
                links={links}
                onPlay={handlePlay}
                onAdd={() => {
                  setEditLink(null);
                  setShowAddModal(true);
                }}
                onEdit={(link) => {
                  setEditLink(link);
                  setShowAddModal(true);
                }}
                onDelete={handleDeleteLink}
                onReorder={handleReorder}
              />
            </motion.div>
          ) : (
            <motion.div
              key="play"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1 overflow-hidden flex flex-col"
            >
              {/* View grid */}
              <div className="flex-1 overflow-hidden">
                <ViewGrid
                  viewMode={viewMode}
                  views={views}
                  links={links}
                  isPlaying={isPlaying}
                  overlayIndex={overlayIndex}
                  onShowOverlay={(i) => setOverlayIndex(i)}
                  onHideOverlay={() => setOverlayIndex(null)}
                  onStatusChange={handleStatusChange}
                />
              </div>

              {/* Ad banner */}
              <AdBanner
                enabled={appState.adsEnabled && appState.bannerEnabled}
                collapsed={adCollapsed}
                onToggleCollapse={() => setAdCollapsed((v) => !v)}
              />

              {/* Control bar */}
              <ControlBar
                viewMode={viewMode}
                onViewModeChange={handleViewModeChange}
                onStop={handleStop}
                onSettings={() => setShowSettings(true)}
                adBannerHeight={
                  appState.adsEnabled && appState.bannerEnabled
                    ? adCollapsed ? 12 : 50
                    : 0
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Modals */}
      <AddLinkModal
        isOpen={showAddModal}
        onClose={() => {
          setShowAddModal(false);
          setEditLink(null);
        }}
        onSave={handleAddLink}
        editLink={editLink}
        nextOrder={links.length}
      />

      <SettingsModal
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        appState={appState}
        onUpdate={handleUpdateAppState}
      />

      <ConfirmDialog
        isOpen={showStopConfirm}
        title="Stop Session?"
        message="All active views will be cleared and you'll return to the link list."
        confirmLabel="Stop"
        cancelLabel="Keep Going"
        confirmColor="#FF006E"
        onConfirm={confirmStop}
        onCancel={() => setShowStopConfirm(false)}
      />

      <ConfirmDialog
        isOpen={!!showDeleteConfirm}
        title="Delete Link?"
        message="This link will be permanently removed from your list."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        confirmColor="#FF006E"
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(null)}
      />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-20 left-1/2 px-4 py-2 rounded text-sm z-50"
            style={{
              background: "#0D1117",
              border: "1px solid #1C2633",
              color: "#E6EDF3",
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
            }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Home;
