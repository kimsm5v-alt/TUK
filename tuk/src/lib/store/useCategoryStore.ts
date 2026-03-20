import { create } from 'zustand';
import { v4 as uuid } from 'uuid';

export interface CategoryConfig {
  id: string;
  key: string; // 고유 key (기존 Category type과 호환)
  label: string;
  icon: string;
  color: string;
  bg: string;
  secret: boolean;
  order: number;
  isCustom: boolean; // 사용자 추가 여부
}

// 기본 카테고리 (PRD 1.6)
const DEFAULT_CATEGORIES: CategoryConfig[] = [
  { id: 'cat-1', key: 'observation', label: '학생 관찰', icon: 'Eye', color: '#0D9B85', bg: '#E6F7F4', secret: false, order: 0, isCustom: false },
  { id: 'cat-2', key: 'todo', label: '할 일', icon: 'ClipboardList', color: '#3182F6', bg: '#E8F3FF', secret: false, order: 1, isCustom: false },
  { id: 'cat-3', key: 'lesson', label: '수업 레시피', icon: 'BookOpen', color: '#D97706', bg: '#FFF7E6', secret: false, order: 2, isCustom: false },
  { id: 'cat-4', key: 'communication', label: '외부 소통', icon: 'Phone', color: '#0891B2', bg: '#E0F7FA', secret: false, order: 3, isCustom: false },
  { id: 'cat-5', key: 'private', label: '개인&비밀', icon: 'Lock', color: '#8B5CF6', bg: '#F0EAFF', secret: true, order: 4, isCustom: false },
  { id: 'cat-6', key: 'mindcare', label: '감정 일기장', icon: 'Heart', color: '#F43F5E', bg: '#FEE8EC', secret: true, order: 5, isCustom: false },
];

interface CategoryStore {
  categories: CategoryConfig[];
  addCategory: (label: string, color: string, icon: string) => void;
  updateCategory: (id: string, updates: Partial<Omit<CategoryConfig, 'id' | 'key' | 'isCustom'>>) => void;
  deleteCategory: (id: string) => void;
  reorderCategories: (fromIndex: number, toIndex: number) => void;
  toggleSecret: (id: string) => void;
  getCategoryByKey: (key: string) => CategoryConfig | undefined;
}

export const useCategoryStore = create<CategoryStore>((set, get) => ({
  categories: DEFAULT_CATEGORIES,

  addCategory: (label, color, icon) => {
    const newCat: CategoryConfig = {
      id: uuid(),
      key: `custom-${uuid().slice(0, 8)}`,
      label,
      icon,
      color,
      bg: color + '1A', // 10% opacity
      secret: false,
      order: get().categories.length,
      isCustom: true,
    };
    set((state) => ({ categories: [...state.categories, newCat] }));
  },

  updateCategory: (id, updates) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === id ? { ...cat, ...updates } : cat
      ),
    })),

  deleteCategory: (id) =>
    set((state) => ({
      categories: state.categories.filter((cat) => cat.id !== id),
    })),

  reorderCategories: (fromIndex, toIndex) => {
    set((state) => {
      const cats = [...state.categories];
      const [removed] = cats.splice(fromIndex, 1);
      cats.splice(toIndex, 0, removed);
      return { categories: cats.map((c, i) => ({ ...c, order: i })) };
    });
  },

  toggleSecret: (id) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === id ? { ...cat, secret: !cat.secret } : cat
      ),
    })),

  getCategoryByKey: (key) => get().categories.find((c) => c.key === key),
}));
