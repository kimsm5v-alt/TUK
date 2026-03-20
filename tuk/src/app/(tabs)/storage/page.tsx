'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, FileText, Sparkles, CheckSquare, Loader2, List, Grid2X2 } from 'lucide-react';
import { useMemoStore } from '@/lib/store/useMemoStore';
import { useViewStore } from '@/lib/store/useViewStore';
import { useToastStore } from '@/lib/store/useToastStore';
import { categoryMeta, STORAGE_TAB_ORDER } from '@/lib/constants/theme';
import type { Category } from '@/lib/constants/theme';
import MemoCard from '@/components/MemoCard';
import ToastContainer from '@/components/Toast';
import SummaryCard from '@/components/SummaryCard';

type TabKey = 'all' | Category;

export default function StoragePage() {
  const viewMode = useViewStore((s) => s.viewMode);
  const storageViewMode = useViewStore((s) => s.storageViewMode);
  const setStorageViewMode = useViewStore((s) => s.setStorageViewMode);
  const memos = useMemoStore((s) => s.memos);
  const showToast = useToastStore((s) => s.showToast);
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [unlockedSecrets, setUnlockedSecrets] = useState<Set<Category>>(new Set());
  const tabsRef = useRef<HTMLDivElement>(null);

  // 멀티 선택 상태
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // AI 요약 상태
  const [isLoading, setIsLoading] = useState(false);
  const [categorySummary, setCategorySummary] = useState<string | null>(null);
  const [studentSummaries, setStudentSummaries] = useState<Record<string, string>>({});
  const [multiSummary, setMultiSummary] = useState<string | null>(null);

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

  // 선택 모드 토글
  const toggleSelectMode = () => {
    setSelectMode(!selectMode);
    setSelectedIds(new Set());
    setMultiSummary(null);
  };

  // 메모 선택/해제
  const handleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // 멀티 선택 요약
  const handleMultiSummarize = async () => {
    if (selectedIds.size === 0) {
      showToast('요약할 메모를 선택해주세요');
      return;
    }

    setIsLoading(true);
    const selectedMemos = memos.filter((m) => selectedIds.has(m.id));

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memos: selectedMemos.map((m) => m.content),
          mode: 'multi',
        }),
      });

      const data = await res.json();
      if (data.summary) {
        setMultiSummary(data.summary);
      } else {
        showToast('요약에 실패했습니다');
      }
    } catch {
      showToast('요약 중 오류가 발생했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  // 학생별 요약
  const handleStudentSummarize = async (studentName: string, studentMemos: typeof memos) => {
    setIsLoading(true);

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memos: studentMemos.map((m) => m.content),
          mode: 'student',
          studentName,
        }),
      });

      const data = await res.json();
      if (data.summary) {
        setStudentSummaries((prev) => ({ ...prev, [studentName]: data.summary }));
      } else {
        showToast('요약에 실패했습니다');
      }
    } catch {
      showToast('요약 중 오류가 발생했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  // 카테고리별 요약
  const handleCategorySummarize = async () => {
    if (activeTab === 'all') return;

    setIsLoading(true);
    const categoryMemos = memos.filter((m) => m.category === activeTab);

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memos: categoryMemos.map((m) => m.content),
          mode: 'category',
          categoryName: categoryMeta[activeTab as Category].label,
        }),
      });

      const data = await res.json();
      if (data.summary) {
        setCategorySummary(data.summary);
      } else {
        showToast('요약에 실패했습니다');
      }
    } catch {
      showToast('요약 중 오류가 발생했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  // 탭 변경 시 요약 초기화
  const handleTabChange = (key: TabKey) => {
    setActiveTab(key);
    setCategorySummary(null);
    setSelectMode(false);
    setSelectedIds(new Set());
    setMultiSummary(null);
  };

  return (
    <div className="flex flex-col h-full">
      <ToastContainer />

      {/* 헤더 */}
      <div className={`${pad} ${viewMode === 'desktop' ? 'pt-12 pb-4' : 'pt-6 pb-3'}`}>
        <div className="flex items-center justify-between">
          <h1 className="text-[28px] font-bold leading-[36px] text-text-primary">
            보관함
          </h1>
          <div className="flex items-center gap-2">
            {/* 뷰 모드 토글 */}
            <div className="flex items-center bg-bg-secondary rounded-lg p-1">
              <button
                onClick={() => setStorageViewMode('list')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer
                           ${storageViewMode === 'list' ? 'text-accent bg-bg-primary' : 'text-text-tertiary hover:text-text-secondary'}`}
              >
                <List size={16} strokeWidth={2} />
              </button>
              <button
                onClick={() => setStorageViewMode('grid')}
                className={`p-1.5 rounded-md transition-colors cursor-pointer
                           ${storageViewMode === 'grid' ? 'text-accent bg-bg-primary' : 'text-text-tertiary hover:text-text-secondary'}`}
              >
                <Grid2X2 size={16} strokeWidth={2} />
              </button>
            </div>
            {/* 선택 모드 토글 */}
            <button
              onClick={toggleSelectMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer
                         ${selectMode ? 'bg-accent text-white' : 'bg-bg-secondary text-text-secondary'}`}
            >
              <CheckSquare size={14} />
              {selectMode ? '취소' : '선택'}
            </button>
          </div>
        </div>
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
              onClick={() => handleTabChange(tab.key)}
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
        {/* 멀티 선택 요약 결과 */}
        <AnimatePresence>
          {multiSummary && (
            <SummaryCard
              summary={multiSummary}
              onClose={() => setMultiSummary(null)}
              title={`${selectedIds.size}개 메모 통합 요약`}
            />
          )}
        </AnimatePresence>

        {/* 카테고리별 요약 결과 */}
        <AnimatePresence>
          {categorySummary && activeTab !== 'all' && (
            <SummaryCard
              summary={categorySummary}
              onClose={() => setCategorySummary(null)}
              title={`${categoryMeta[activeTab as Category].label} 요약`}
            />
          )}
        </AnimatePresence>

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
              <div className="flex items-center justify-between mb-4">
                <p className="text-[15px] font-semibold text-text-primary">
                  학생 관찰 ({memos.filter((m) => m.category === 'observation').length})
                </p>
              </div>
              <div className="space-y-5">
                {Object.entries(getObservationGroups()).map(([student, studentMemos]) => (
                  <div key={student}>
                    {/* 학생별 요약 결과 */}
                    <AnimatePresence>
                      {studentSummaries[student] && (
                        <SummaryCard
                          summary={studentSummaries[student]}
                          onClose={() => setStudentSummaries((prev) => {
                            const next = { ...prev };
                            delete next[student];
                            return next;
                          })}
                          title={`${student} 종합 요약`}
                        />
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[13px] font-medium text-text-secondary">
                        {student}
                      </p>
                      {/* 학생별 요약 버튼 */}
                      <button
                        onClick={() => handleStudentSummarize(student, studentMemos)}
                        disabled={isLoading}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium
                                   bg-[var(--teal-bg)] text-[var(--cat-observation)] hover:opacity-80 transition-opacity
                                   disabled:opacity-50"
                      >
                        {isLoading ? (
                          <Loader2 size={12} className="animate-spin" />
                        ) : (
                          <Sparkles size={12} />
                        )}
                        요약
                      </button>
                    </div>
                    <div className={storageViewMode === 'grid'
                      ? 'grid grid-cols-2 md:grid-cols-3 gap-3'
                      : 'space-y-2.5'
                    }>
                      {studentMemos.map((m) => (
                        <MemoCard
                          key={m.id}
                          memo={m}
                          selectable={selectMode}
                          selected={selectedIds.has(m.id)}
                          onSelect={handleSelect}
                          gridView={storageViewMode === 'grid'}
                        />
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
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[15px] font-semibold text-text-primary">
                    {categoryMeta[activeTab as Category].label} ({filteredMemos.length})
                  </p>
                  {/* 카테고리별 요약 버튼 */}
                  <button
                    onClick={handleCategorySummarize}
                    disabled={isLoading || filteredMemos.length === 0}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13px] font-medium
                               bg-[var(--teal-bg)] text-[var(--cat-observation)] hover:opacity-80 transition-opacity
                               disabled:opacity-50"
                  >
                    {isLoading ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    오늘 요약
                  </button>
                </div>
              )}
              <motion.div
                key={storageViewMode}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className={storageViewMode === 'grid'
                  ? 'grid grid-cols-2 md:grid-cols-3 gap-3'
                  : 'space-y-2.5'
                }
              >
                {filteredMemos.map((memo) => {
                  const isMemSecret = categoryMeta[memo.category].secret;
                  const isMemLocked = isMemSecret && !isUnlocked(memo.category);
                  return (
                    <MemoCard
                      key={memo.id}
                      memo={memo}
                      secretLocked={isMemLocked}
                      selectable={selectMode}
                      selected={selectedIds.has(memo.id)}
                      onSelect={handleSelect}
                      gridView={storageViewMode === 'grid'}
                    />
                  );
                })}
                {filteredMemos.length === 0 && (
                  <p className={`text-[13px] text-text-tertiary py-8 text-center ${storageViewMode === 'grid' ? 'col-span-full' : ''}`}>
                    아직 메모가 없습니다.
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 멀티 선택 액션 바 */}
      <AnimatePresence>
        {selectMode && selectedIds.size > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className={`${pad} py-4 bg-bg-primary border-t border-divider`}
          >
            <div className="flex items-center justify-between">
              <p className="text-[15px] text-text-primary font-medium">
                {selectedIds.size}개 선택됨
              </p>
              <button
                onClick={handleMultiSummarize}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-[15px] font-semibold
                           disabled:opacity-50"
              >
                {isLoading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Sparkles size={16} />
                )}
                AI 요약
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
