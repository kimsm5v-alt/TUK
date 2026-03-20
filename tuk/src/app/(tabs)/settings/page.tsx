'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  Sun,
  Moon,
  Monitor,
  FolderCog,
  User,
  Bell,
  Lock,
  Download,
  Smartphone,
  Megaphone,
  Info,
  LogOut,
  Check,
  X,
  Plus,
  Trash2,
  GripVertical,
} from 'lucide-react';
import { useViewStore } from '@/lib/store/useViewStore';
import { useSettingsStore, type ThemeMode } from '@/lib/store/useSettingsStore';
import { useCategoryStore, type CategoryConfig } from '@/lib/store/useCategoryStore';
import { useToastStore } from '@/lib/store/useToastStore';
import ToastContainer from '@/components/Toast';
import CategoryIcon from '@/components/CategoryIcon';

type SettingsView = 'main' | 'category' | 'theme';

export default function SettingsPage() {
  const viewMode = useViewStore((s) => s.viewMode);
  const showToast = useToastStore((s) => s.showToast);
  const { themeMode, setThemeMode } = useSettingsStore();
  const { categories, addCategory, updateCategory, deleteCategory, toggleSecret, reorderCategories } = useCategoryStore();

  const [view, setView] = useState<SettingsView>('main');
  const [editingCategory, setEditingCategory] = useState<CategoryConfig | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const pad = viewMode === 'desktop' ? 'px-12' : 'px-5';

  const handleStubMenu = (label: string) => {
    showToast(`${label}은 준비 중입니다`);
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      addCategory(newCategoryName.trim(), '#6B7684', 'Tag');
      setNewCategoryName('');
      setShowAddCategory(false);
      showToast('카테고리가 추가되었습니다');
    }
  };

  const handleDeleteCategory = (cat: CategoryConfig) => {
    if (cat.isCustom) {
      deleteCategory(cat.id);
      showToast(`"${cat.label}" 카테고리가 삭제되었습니다`);
    } else {
      showToast('기본 카테고리는 삭제할 수 없습니다');
    }
  };

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      reorderCategories(draggedIndex, index);
      setDraggedIndex(index);
    }
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // 메인 설정 화면
  const MainSettings = () => (
    <div className="space-y-6">
      {/* 동작하는 설정 */}
      <section>
        <h2 className="text-[13px] font-medium text-text-secondary mb-2 px-1">설정</h2>
        <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
          <MenuItem
            icon={<FolderCog size={20} />}
            label="카테고리 관리"
            onClick={() => setView('category')}
            showArrow
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={themeMode === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
            label="다크모드"
            value={themeMode === 'light' ? '라이트' : themeMode === 'dark' ? '다크' : '시스템'}
            onClick={() => setView('theme')}
            showArrow
          />
        </div>
      </section>

      {/* UI만 있는 설정 */}
      <section>
        <h2 className="text-[13px] font-medium text-text-secondary mb-2 px-1">계정</h2>
        <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
          <MenuItem
            icon={<User size={20} />}
            label="내 정보"
            onClick={() => handleStubMenu('내 정보')}
            showArrow
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={<Bell size={20} />}
            label="알림 설정"
            onClick={() => handleStubMenu('알림 설정')}
            showArrow
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={<Lock size={20} />}
            label="잠금 설정"
            onClick={() => handleStubMenu('잠금 설정')}
            showArrow
          />
        </div>
      </section>

      <section>
        <h2 className="text-[13px] font-medium text-text-secondary mb-2 px-1">데이터</h2>
        <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
          <MenuItem
            icon={<Download size={20} />}
            label="데이터 내보내기"
            onClick={() => handleStubMenu('데이터 내보내기')}
            showArrow
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={<Smartphone size={20} />}
            label="연동 기기 관리"
            onClick={() => handleStubMenu('연동 기기 관리')}
            showArrow
          />
        </div>
      </section>

      <section>
        <h2 className="text-[13px] font-medium text-text-secondary mb-2 px-1">정보</h2>
        <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
          <MenuItem
            icon={<Megaphone size={20} />}
            label="공지사항"
            onClick={() => handleStubMenu('공지사항')}
            showArrow
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={<Info size={20} />}
            label="버전 정보"
            value="v0.1 Prototype"
          />
          <div className="h-px bg-divider mx-4" />
          <MenuItem
            icon={<LogOut size={20} />}
            label="로그아웃"
            onClick={() => handleStubMenu('로그아웃')}
            danger
          />
        </div>
      </section>
    </div>
  );

  // 카테고리 관리 화면
  const CategorySettings = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[13px] text-text-secondary">
          드래그하여 순서 변경 가능
        </p>
        <button
          onClick={() => setShowAddCategory(true)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-accent text-white text-[13px] font-medium"
        >
          <Plus size={14} />
          추가
        </button>
      </div>

      {/* 카테고리 추가 입력 */}
      <AnimatePresence>
        {showAddCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center gap-2 p-3 bg-bg-primary rounded-xl border border-divider mb-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="새 카테고리 이름"
                className="flex-1 bg-transparent text-[15px] text-text-primary placeholder:text-text-tertiary outline-none"
                autoFocus
              />
              <button
                onClick={handleAddCategory}
                className="p-1.5 rounded-lg bg-accent text-white"
              >
                <Check size={16} />
              </button>
              <button
                onClick={() => {
                  setShowAddCategory(false);
                  setNewCategoryName('');
                }}
                className="p-1.5 rounded-lg bg-bg-tertiary text-text-secondary"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 카테고리 목록 */}
      <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
        {categories
          .sort((a, b) => a.order - b.order)
          .map((cat, index) => (
            <div
              key={cat.id}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragEnd={handleDragEnd}
              className={`flex items-center gap-3 px-4 py-3 cursor-grab active:cursor-grabbing
                         ${draggedIndex === index ? 'bg-bg-tertiary' : ''}
                         ${index > 0 ? 'border-t border-divider' : ''}`}
            >
              <GripVertical size={16} className="text-text-tertiary" />
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: cat.bg }}
              >
                <CategoryIcon name={cat.icon} size={18} color={cat.color} />
              </div>
              <div className="flex-1">
                <p className="text-[15px] text-text-primary font-medium">{cat.label}</p>
                {!cat.isCustom && (
                  <p className="text-[11px] text-text-tertiary">기본</p>
                )}
              </div>

              {/* 비밀 토글 */}
              <button
                onClick={() => toggleSecret(cat.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors
                           ${cat.secret
                             ? 'bg-[var(--cat-private-bg)] text-[var(--cat-private)]'
                             : 'bg-bg-tertiary text-text-tertiary'
                           }`}
              >
                {cat.secret ? '비밀' : '공개'}
              </button>

              {/* 삭제 버튼 (커스텀만) */}
              {cat.isCustom && (
                <button
                  onClick={() => handleDeleteCategory(cat)}
                  className="p-1.5 text-text-tertiary hover:text-[var(--cat-mindcare)]"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
      </div>
    </div>
  );

  // 다크모드 설정 화면
  const ThemeSettings = () => {
    const options: { mode: ThemeMode; icon: React.ReactNode; label: string }[] = [
      { mode: 'light', icon: <Sun size={20} />, label: '라이트' },
      { mode: 'dark', icon: <Moon size={20} />, label: '다크' },
      { mode: 'system', icon: <Monitor size={20} />, label: '시스템 설정 따르기' },
    ];

    return (
      <div className="bg-bg-primary rounded-2xl border border-divider overflow-hidden">
        {options.map((opt, index) => (
          <button
            key={opt.mode}
            onClick={() => setThemeMode(opt.mode)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 text-left
                       ${index > 0 ? 'border-t border-divider' : ''}`}
          >
            <span className="text-text-secondary">{opt.icon}</span>
            <span className="flex-1 text-[15px] text-text-primary">{opt.label}</span>
            {themeMode === opt.mode && (
              <Check size={18} className="text-accent" />
            )}
          </button>
        ))}
      </div>
    );
  };

  const getTitle = () => {
    switch (view) {
      case 'category':
        return '카테고리 관리';
      case 'theme':
        return '다크모드';
      default:
        return '설정';
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ToastContainer />

      {/* 헤더 */}
      <div className={`${pad} ${viewMode === 'desktop' ? 'pt-12 pb-4' : 'pt-6 pb-3'}`}>
        <div className="flex items-center gap-3">
          {view !== 'main' && (
            <button
              onClick={() => setView('main')}
              className="p-1 -ml-1 text-text-secondary hover:text-text-primary"
            >
              <ChevronRight size={20} className="rotate-180" />
            </button>
          )}
          <h1 className="text-[28px] font-bold leading-[36px] text-text-primary">
            {getTitle()}
          </h1>
        </div>
      </div>

      {/* 콘텐츠 */}
      <div className={`${pad} flex-1 overflow-auto pb-8`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: view === 'main' ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: view === 'main' ? 20 : -20 }}
            transition={{ duration: 0.15 }}
          >
            {view === 'main' && <MainSettings />}
            {view === 'category' && <CategorySettings />}
            {view === 'theme' && <ThemeSettings />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// 메뉴 아이템 컴포넌트
function MenuItem({
  icon,
  label,
  value,
  onClick,
  showArrow,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onClick?: () => void;
  showArrow?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-bg-secondary transition-colors"
    >
      <span className={danger ? 'text-[var(--cat-mindcare)]' : 'text-text-secondary'}>
        {icon}
      </span>
      <span className={`flex-1 text-[15px] ${danger ? 'text-[var(--cat-mindcare)]' : 'text-text-primary'}`}>
        {label}
      </span>
      {value && (
        <span className="text-[13px] text-text-tertiary">{value}</span>
      )}
      {showArrow && (
        <ChevronRight size={16} className="text-text-tertiary" />
      )}
    </button>
  );
}
