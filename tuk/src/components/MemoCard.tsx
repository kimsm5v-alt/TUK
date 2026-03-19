'use client';

import { useState } from 'react';
import { Bell, MoreHorizontal, Lock } from 'lucide-react';
import type { Memo } from '@/lib/store/types';
import { categoryMeta } from '@/lib/constants/theme';
import { useToastStore } from '@/lib/store/useToastStore';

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
  secretLocked?: boolean; // 비밀 카테고리 잠금 상태
}

export default function MemoCard({ memo, compact, showActions = true, secretLocked }: Props) {
  const meta = categoryMeta[memo.category];
  const showToast = useToastStore((s) => s.showToast);
  const [expanded, setExpanded] = useState(false);

  const isSecret = meta.secret;
  const isLocked = secretLocked ?? isSecret;

  const handleTap = () => {
    if (isLocked) {
      showToast('이 메모를 보려면 인증이 필요합니다');
      return;
    }
    setExpanded((prev) => !prev);
  };

  return (
    <div
      onClick={handleTap}
      className="bg-bg-primary rounded-xl border border-divider cursor-pointer hover:border-text-tertiary/30 transition-colors"
      style={{ padding: compact ? '10px 14px' : '14px 16px' }}
    >
      {/* 상단: 카테고리 태그 pill + 액션 + 시간 */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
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
          {/* 카테고리별 액션 버튼 */}
          {showActions && !compact && !isLocked && memo.category === 'todo' && (
            <button
              onClick={(e) => { e.stopPropagation(); showToast('알림 설정은 다음 업데이트에서 만나요!'); }}
              className="p-1 text-text-tertiary hover:text-text-secondary"
            >
              <Bell size={14} strokeWidth={2} />
            </button>
          )}
          {showActions && !compact && !isLocked && memo.category === 'communication' && (
            <button
              onClick={(e) => { e.stopPropagation(); showToast('상담 일지 자동 생성은 다음 업데이트에서 만나요!'); }}
              className="p-1 text-text-tertiary hover:text-text-secondary"
            >
              <MoreHorizontal size={14} strokeWidth={2} />
            </button>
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
  );
}
