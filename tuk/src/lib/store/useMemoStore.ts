import { create } from 'zustand';
import type { Memo, Category } from './types';
import { DUMMY_MEMOS } from './dummyData';

interface MemoStore {
  memos: Memo[];
  addMemo: (memo: Memo) => void;
  updateCategory: (id: string, category: Category) => void;
  updateMemo: (id: string, content: string) => void;
  deleteMemo: (id: string) => void;
}

export const useMemoStore = create<MemoStore>((set) => ({
  memos: DUMMY_MEMOS,

  addMemo: (memo) =>
    set((state) => ({ memos: [memo, ...state.memos] })),

  updateCategory: (id, category) =>
    set((state) => ({
      memos: state.memos.map((m) =>
        m.id === id ? { ...m, category } : m
      ),
    })),

  updateMemo: (id, content) =>
    set((state) => ({
      memos: state.memos.map((m) =>
        m.id === id ? { ...m, content } : m
      ),
    })),

  deleteMemo: (id) =>
    set((state) => ({
      memos: state.memos.filter((m) => m.id !== id),
    })),
}));
