export interface Link {
  id: string;
  title: string;
  url: string;
  order: number;
}

export type ViewMode = 1 | 2 | 3 | 4;

export type ViewStatus = "idle" | "loading" | "loaded" | "error";

export interface ViewState {
  id: string;
  linkId: string | null;
  status: ViewStatus;
  errorMessage?: string;
}

export interface AppState {
  lastViewMode: ViewMode;
  adsEnabled: boolean;
  bannerEnabled: boolean;
  interstitialEnabled: boolean;
  orientationLock: boolean;
  lastAdShown: number | null;
}

export type AppMode = "list" | "play";
