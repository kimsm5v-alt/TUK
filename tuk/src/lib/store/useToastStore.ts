import { create } from 'zustand';

interface Toast {
  id: string;
  message: string;
  dotColor?: string;
}

interface ToastStore {
  toasts: Toast[];
  showToast: (message: string, dotColor?: string) => void;
  removeToast: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],

  showToast: (message, dotColor) => {
    const id = Date.now().toString();
    set((state) => ({
      toasts: [...state.toasts, { id, message, dotColor }],
    }));
    // 2초 후 자동 디스미스
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 2000);
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
