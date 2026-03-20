'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, MoreHorizontal, Lock, Sparkles, Loader2, Pencil, Trash2, Share2 } from 'lucide-react';
import type { Memo } from '@/lib/store/types';
import { categoryMeta } from '@/lib/constants/theme';
import { useToastStore } from '@/lib/store/useToastStore';
import { useMemoStore } from '@/lib/store/useMemoStore';
import SummaryCard from './SummaryCard';

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return '방금 전';
  if (minutes < 60) return `${minutes}분 전`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}시간 전`;
  return `${Math.floor(hours / 24)}일 전`;
}

interface Props {
  memo: Memo;
  compact?: boolean;
  showActions?: boolean;
  secretLocked?: boolean;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (id: string) => void;
  gridView?: boolean;
}

export default function MemoCard({
  memo,
  compact,
  showActions = true,
  secretLocked,
  selectable,
  selected,
  onSelect,
  gridView,
}: Props) {
  const meta = categoryMeta[memo.category];
  const showToast = useToastStore((s) => s.showToast);
  const updateMemo = useMemoStore((s) => s.updateMemo);
  const deleteMemo = useMemoStore((s) => s.deleteMemo);
  const [expanded, setExpanded] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(memo.content);

  const isSecret = meta.secret;
  const isLocked = secretLocked ?? isSecret;

  // 짧은 메모 판별 (한 줄 = 약 40자 이하, 줄바꿈 없음)
  const isShortMemo = memo.content.length <= 40 && !memo.content.includes('\n');

  const handleTap = () => {
    if (selectable && onSelect) {
      onSelect(memo.id);
      return;
    }
    if (isLocked) {
      showToast('이 메모를 보려면 인증이 필요합니다');
      return;
    }
    setExpanded((prev) => !prev);
    setShowMenu(false);
  };

  const handleSummarize = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    setIsLoading(true);

    try {
      const res = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          memos: [memo.content],
          mode: 'single',
        }),
      });

      const data = await res.json();
      if (data.summary) {
        setSummary(data.summary);
      } else {
        showToast('요약에 실패했습니다');
      }
    } catch {
      showToast('요약 중 오류가 발생했습니다');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMoreClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(!showMenu);
  };

  const handleCounselingLog = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    showToast('상담 일지 자동 생성은 다음 업데이트에서 만나요!');
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    setEditText(memo.content);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== memo.content) {
      updateMemo(memo.id, trimmed);
      showToast('메모가 수정되었습니다');
    }
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(memo.content);
    setIsEditing(false);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    deleteMemo(memo.id);
    showToast('메모가 삭제되었습니다');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    showToast('공유 기능은 준비중입니다');
  };

  // 그리드 뷰 레이아웃
  if (gridView) {
    return (
      <div className="relative h-full">
        <AnimatePresence>
          {summary && (
            <SummaryCard
              summary={summary}
              onClose={() => setSummary(null)}
              title="AI 요약"
            />
          )}
        </AnimatePresence>

        <div
          onClick={handleTap}
          className={`rounded-xl border cursor-pointer hover:border-text-tertiary/30 transition-colors h-[160px] flex flex-col
                     ${selected ? 'border-accent ring-1 ring-accent' : 'border-divider/50'}`}
          style={{ padding: '14px 16px', backgroundColor: meta.cardBg }}
        >
          {/* 상단: 카테고리 태그 pill + 더보기/선택 체크박스 */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium leading-[14px]"
              style={{ backgroundColor: meta.bg, color: meta.color }}
            >
              {isSecret && <Lock size={10} strokeWidth={2.5} />}
              {meta.label}
            </span>

            <div className="flex items-center gap-1">
              {/* 로딩 표시 */}
              {isLoading && (
                <Loader2 size={12} className="text-text-tertiary animate-spin" />
              )}

              {/* 더보기 메뉴 */}
              {showActions && !isLocked && !selectable && (
                <div className="relative">
                  <button
                    onClick={handleMoreClick}
                    className="p-1 text-text-tertiary hover:text-text-secondary"
                  >
                    <MoreHorizontal size={14} strokeWidth={2} />
                  </button>

                  {/* 드롭다운 메뉴 */}
                  <AnimatePresence>
                    {showMenu && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -4 }}
                        transition={{ duration: 0.1 }}
                        className="absolute right-0 top-full mt-1 z-50 bg-bg-primary rounded-lg border border-divider shadow-lg overflow-hidden min-w-[120px]"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={handleEdit}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                        >
                          <Pencil size={14} className="text-text-secondary" />
                          수정
                        </button>
                        <button
                          onClick={handleDelete}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                        >
                          <Trash2 size={14} className="text-text-secondary" />
                          삭제
                        </button>
                        <button
                          onClick={handleShare}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                        >
                          <Share2 size={14} className="text-text-secondary" />
                          공유
                        </button>
                        <div className="border-t border-divider" />
                        {memo.category === 'communication' ? (
                          <button
                            onClick={handleCounselingLog}
                            className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                          >
                            <Sparkles size={14} style={{ color: 'var(--cat-communication)' }} />
                            상담 일지 생성
                          </button>
                        ) : (
                          <button
                            onClick={handleSummarize}
                            disabled={isLoading}
                            className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors disabled:opacity-50"
                          >
                            <Sparkles size={14} style={{ color: 'var(--cat-observation)' }} />
                            AI 요약
                          </button>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* 선택 체크박스 */}
              {selectable && (
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors shrink-0
                             ${selected ? 'bg-accent border-accent' : 'border-text-tertiary'}`}
                >
                  {selected && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 중간: 본문 (3줄까지) */}
          <div className="flex-1 overflow-hidden">
            {isLocked ? (
              <p className="text-[14px] leading-[20px] text-text-tertiary select-none">
                ·········
                <br />
                ·········
              </p>
            ) : (
              <p className="text-[14px] leading-[20px] text-text-primary line-clamp-3">
                {memo.content}
              </p>
            )}
          </div>

          {/* 하단: 시간 */}
          <div className="flex justify-end mt-2">
            <span className="text-[11px] leading-[14px] text-text-tertiary">
              {timeAgo(memo.createdAt)}
            </span>
          </div>
        </div>

        {showMenu && (
          <div
            className="fixed inset-0 z-40"
            onClick={() => setShowMenu(false)}
          />
        )}
      </div>
    );
  }

  // 리스트 뷰 레이아웃 (기존)
  return (
    <div className="relative">
      {/* AI 요약 결과 */}
      <AnimatePresence>
        {summary && (
          <SummaryCard
            summary={summary}
            onClose={() => setSummary(null)}
            title="AI 요약"
          />
        )}
      </AnimatePresence>

      <div
        onClick={handleTap}
        className={`rounded-xl border cursor-pointer hover:border-text-tertiary/30 transition-colors
                   ${selected ? 'border-accent ring-1 ring-accent' : 'border-divider/50'}`}
        style={{
          padding: compact ? '10px 14px' : isShortMemo ? '10px 14px' : '14px 16px',
          backgroundColor: meta.cardBg,
        }}
      >
        {/* 상단: 카테고리 태그 pill + 액션 + 시간 */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <div className="flex items-center gap-2">
            {/* 선택 체크박스 */}
            {selectable && (
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors
                           ${selected ? 'bg-accent border-accent' : 'border-text-tertiary'}`}
              >
                {selected && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            )}

            {/* 카테고리 태그 pill */}
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium leading-[14px]"
              style={{ backgroundColor: meta.bg, color: meta.color }}
            >
              {isSecret && <Lock size={10} strokeWidth={2.5} />}
              {meta.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {/* 로딩 표시 */}
            {isLoading && (
              <Loader2 size={14} className="text-text-tertiary animate-spin" />
            )}

            {/* 카테고리별 액션 버튼 */}
            {showActions && !compact && !isLocked && !selectable && memo.category === 'todo' && (
              <button
                onClick={(e) => { e.stopPropagation(); showToast('알림 설정은 다음 업데이트에서 만나요!'); }}
                className="p-1 text-text-tertiary hover:text-text-secondary"
              >
                <Bell size={14} strokeWidth={2} />
              </button>
            )}

            {/* 더보기 메뉴 (AI 요약 포함) */}
            {showActions && !compact && !isLocked && !selectable && (
              <div className="relative">
                <button
                  onClick={handleMoreClick}
                  className="p-1 text-text-tertiary hover:text-text-secondary"
                >
                  <MoreHorizontal size={14} strokeWidth={2} />
                </button>

                {/* 드롭다운 메뉴 */}
                <AnimatePresence>
                  {showMenu && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.1 }}
                      className="absolute right-0 top-full mt-1 z-50 bg-bg-primary rounded-lg border border-divider shadow-lg overflow-hidden min-w-[120px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={handleEdit}
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                      >
                        <Pencil size={14} className="text-text-secondary" />
                        수정
                      </button>
                      <button
                        onClick={handleDelete}
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                      >
                        <Trash2 size={14} className="text-text-secondary" />
                        삭제
                      </button>
                      <button
                        onClick={handleShare}
                        className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                      >
                        <Share2 size={14} className="text-text-secondary" />
                        공유
                      </button>
                      <div className="border-t border-divider" />
                      {memo.category === 'communication' ? (
                        <button
                          onClick={handleCounselingLog}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors"
                        >
                          <Sparkles size={14} style={{ color: 'var(--cat-communication)' }} />
                          상담 일지 생성
                        </button>
                      ) : (
                        <button
                          onClick={handleSummarize}
                          disabled={isLoading}
                          className="w-full flex items-center gap-2 px-3 py-2.5 text-left text-[13px] text-text-primary hover:bg-bg-secondary transition-colors disabled:opacity-50"
                        >
                          <Sparkles size={14} style={{ color: 'var(--cat-observation)' }} />
                          AI 요약
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* 시간 */}
            <span className="text-[13px] leading-[18px] text-text-tertiary shrink-0">
              {timeAgo(memo.createdAt)}
            </span>
          </div>
        </div>

        {/* 하단: 본문 */}
        {isLocked ? (
          <p className="text-[15px] leading-[22px] text-text-tertiary select-none">
            ·······························
          </p>
        ) : isEditing ? (
          <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
            <textarea
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="w-full text-[15px] leading-[22px] text-text-primary bg-bg-secondary rounded-lg p-2 outline-none focus:ring-1 focus:ring-accent resize-none"
              rows={3}
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={handleCancelEdit}
                className="px-3 py-1.5 text-[13px] text-text-secondary hover:text-text-primary transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1.5 text-[13px] text-white rounded-lg"
                style={{ backgroundColor: 'var(--brand-primary)' }}
              >
                저장
              </button>
            </div>
          </div>
        ) : (
          <p
            className={`text-[15px] leading-[22px] text-text-primary transition-all duration-200 ${
              expanded ? '' : compact ? 'truncate' : 'line-clamp-2'
            }`}
          >
            {memo.content}
          </p>
        )}
      </div>

      {/* 메뉴 닫기 오버레이 */}
      {showMenu && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  );
}
