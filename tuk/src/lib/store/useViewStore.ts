import { create } from 'zustand';

type ViewMode = 'desktop' | 'mobile';

interface ViewStore {
  viewMode: ViewMode;
  toggleViewMode: () => void;
}

export const useViewStore = create<ViewStore>((set) => ({
  viewMode: 'desktop',
  toggleViewMode: () =>
    set((state) => ({
      viewMode: state.viewMode === 'desktop' ? 'mobile' : 'desktop',
    })),
}));
