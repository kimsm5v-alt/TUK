'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, FileText } from 'lucide-react';
import { useMemoStore } from '@/lib/store/useMemoStore';
import { useViewStore } from '@/lib/store/useViewStore';
import { useToastStore } from '@/lib/store/useToastStore';
import { categoryMeta, STORAGE_TAB_ORDER } from '@/lib/constants/theme';
import type { Category } from '@/lib/constants/theme';
import MemoCard from '@/components/MemoCard';
import ToastContainer from '@/components/Toast';

type TabKey = 'all' | Category;

export default function StoragePage() {
  const viewMode = useViewStore((s) => s.viewMode);
  const memos = useMemoStore((s) => s.memos);
  const showToast = useToastStore((s) => s.showToast);
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [unlockedSecrets, setUnlockedSecrets] = useState<Set<Category>>(new Set());
  const tabsRef = useRef<HTMLDivElement>(null);

  const pad = viewMode === 'desktop' ? 'pl-12 pr-8' : 'pl-8 pr-5';

  const isSecretCategory = (cat: Category) => categoryMeta[cat].secret;
  const isUnlocked = (cat: Category) => unlockedSecrets.has(cat);

  const handleUnlock = (cat: Category) => {
    setUnlockedSecrets((prev) => new Set(prev).add(cat));
  };

  // 탭 데이터
  const tabs: { key: TabKey; label: string; secret: boolean }[] = [
    { key: 'all', label: '전체', secret: false },
    ...STORAGE_TAB_ORDER.map((cat) => ({
      key: cat as TabKey,
      label: categoryMeta[cat].label,
      secret: categoryMeta[cat].secret,
    })),
  ];

  // 필터된 메모
  const getFilteredMemos = () => {
    if (activeTab === 'all') {
      return [...memos].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    return memos
      .filter((m) => m.category === activeTab)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  };

  // 학생 관찰 학생별 그룹핑
  const getObservationGroups = () => {
    const obs = memos
      .filter((m) => m.category === 'observation')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const groups: Record<string, typeof obs> = {};
    obs.forEach((m) => {
      const key = m.entities.student || '기타';
      if (!groups[key]) groups[key] = [];
      groups[key].push(m);
    });
    return groups;
  };

  const filteredMemos = getFilteredMemos();
  const activeIsSecret = activeTab !== 'all' && isSecretCategory(activeTab as Category);
  const activeIsLocked = activeIsSecret && !isUnlocked(activeTab as Category);

  return (
    <div className="flex flex-col h-full">
      <ToastContainer />

      {/* 헤더 */}
      <div className={`${pad} ${viewMode === 'desktop' ? 'pt-12 pb-4' : 'pt-6 pb-3'}`}>
        <h1 className="text-[28px] font-bold leading-[36px] text-text-primary">
          보관함
        </h1>
      </div>

      {/* 카테고리 탭 바 (가로 스크롤) */}
      <div
        ref={tabsRef}
        className={`${pad} pb-4 flex gap-2 overflow-x-auto scrollbar-hide`}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`shrink-0 flex items-center gap-1 px-4 py-2 rounded-full text-[13px] font-medium
                         transition-colors cursor-pointer whitespace-nowrap
                         ${isActive
                           ? 'bg-accent text-white'
                           : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary'
                         }`}
            >
              {tab.secret && <Lock size={12} strokeWidth={2.5} />}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 콘텐츠 */}
      <div className={`${pad} flex-1 overflow-auto pb-8`}>
        <AnimatePresence mode="wait">
          {activeIsLocked ? (
            /* 비밀 카테고리 잠금 화면 */
            <motion.div
              key="locked"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <div className="w-16 h-16 rounded-full bg-bg-secondary flex items-center justify-center mb-4">
                <Lock size={28} className="text-text-tertiary" />
              </div>
              <p className="text-[17px] font-semibold text-text-primary mb-2">
                이 카테고리는 잠겨 있습니다.
              </p>
              <p className="text-[15px] text-text-secondary mb-6">
                탭하여 인증해주세요.
              </p>
              <button
                onClick={() => handleUnlock(activeTab as Category)}
                className="px-6 py-3 rounded-xl bg-accent text-white text-[15px] font-semibold
                           hover:bg-accent/90 transition-colors cursor-pointer"
              >
                잠금 해제
              </button>
            </motion.div>
          ) : activeTab === 'observation' ? (
            /* 학생 관찰: 학생별 그룹핑 */
            <motion.div
              key="observation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-[15px] font-semibold text-text-primary mb-4">
                학생 관찰 ({memos.filter((m) => m.category === 'observation').length})
              </p>
              <div className="space-y-5">
                {Object.entries(getObservationGroups()).map(([student, studentMemos]) => (
                  <div key={student}>
                    <p className="text-[13px] font-medium text-text-secondary mb-2">
                      📌 {student}
                    </p>
                    <div className="space-y-2.5">
                      {studentMemos.map((m) => (
                        <MemoCard key={m.id} memo={m} />
                      ))}
                    </div>
                    <button
                      onClick={() => showToast('생기부 초안 생성은 다음 업데이트에서 만나요!')}
                      className="mt-3 flex items-center gap-2 px-4 py-2.5 rounded-xl
                                 bg-accent-bg text-accent text-[13px] font-medium
                                 hover:bg-accent/10 transition-colors cursor-pointer"
                    >
                      <FileText size={16} strokeWidth={2} />
                      {student} 생기부 초안 생성
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* 전체 탭 또는 일반 카테고리 탭 */
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {activeTab !== 'all' && (
                <p className="text-[15px] font-semibold text-text-primary mb-4">
                  {categoryMeta[activeTab as Category].label} ({filteredMemos.length})
                </p>
              )}
              <div className="space-y-2.5">
                {filteredMemos.map((memo) => {
                  const isMemSecret = categoryMeta[memo.category].secret;
                  const isMemLocked = isMemSecret && !isUnlocked(memo.category);
                  return (
                    <MemoCard
                      key={memo.id}
                      memo={memo}
                      secretLocked={isMemLocked}
                    />
                  );
                })}
                {filteredMemos.length === 0 && (
                  <p className="text-[13px] text-text-tertiary py-8 text-center">
                    아직 메모가 없습니다.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
