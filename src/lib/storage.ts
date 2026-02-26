import { Link, AppState, ViewMode } from "@/types/app";

const LINKS_KEY = "multiview_links";
const APP_STATE_KEY = "multiview_app_state";
const FIRST_LAUNCH_KEY = "multiview_first_launch";

const defaultAppState: AppState = {
  lastViewMode: 4,
  adsEnabled: true,
  bannerEnabled: true,
  interstitialEnabled: true,
  orientationLock: false,
  lastAdShown: null,
};

export function getLinks(): Link[] {
  try {
    const raw = localStorage.getItem(LINKS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Link[];
  } catch {
    return [];
  }
}

export function saveLinks(links: Link[]): void {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

export function getAppState(): AppState {
  try {
    const raw = localStorage.getItem(APP_STATE_KEY);
    if (!raw) return defaultAppState;
    return { ...defaultAppState, ...JSON.parse(raw) };
  } catch {
    return defaultAppState;
  }
}

export function saveAppState(state: AppState): void {
  localStorage.setItem(APP_STATE_KEY, JSON.stringify(state));
}

export function isFirstLaunch(): boolean {
  return !localStorage.getItem(FIRST_LAUNCH_KEY);
}

export function markLaunched(): void {
  localStorage.setItem(FIRST_LAUNCH_KEY, "1");
}

export function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
