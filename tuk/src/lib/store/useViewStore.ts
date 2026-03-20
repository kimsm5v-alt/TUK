import { create } from 'zustand';

type ViewMode = 'desktop' | 'mobile';
type StorageViewMode = 'list' | 'grid';

interface ViewStore {
  viewMode: ViewMode;
  toggleViewMode: () => void;
  storageViewMode: StorageViewMode;
  setStorageViewMode: (mode: StorageViewMode) => void;
}

export const useViewStore = create<ViewStore>((set) => ({
  viewMode: 'desktop',
  toggleViewMode: () =>
    set((state) => ({
      viewMode: state.viewMode === 'desktop' ? 'mobile' : 'desktop',
    })),
  storageViewMode: 'list',
  setStorageViewMode: (mode) => set({ storageViewMode: mode }),
}));
