'use client';

import { useState } from 'react';
import { v4 as uuid } from 'uuid';
import MemoInput from '@/components/MemoInput';
import MemoCard from '@/components/MemoCard';
import ToastContainer from '@/components/Toast';
import ClassifySheet from '@/components/ClassifySheet';
import { useMemoStore } from '@/lib/store/useMemoStore';
import { useToastStore } from '@/lib/store/useToastStore';
import { useViewStore } from '@/lib/store/useViewStore';
import { categoryMeta } from '@/lib/constants/theme';
import type { Memo, Category } from '@/lib/store/types';

export default function HomePage() {
  const viewMode = useViewStore((s) => s.viewMode);
  const memos = useMemoStore((s) => s.memos);
  const addMemo = useMemoStore((s) => s.addMemo);
  const showToast = useToastStore((s) => s.showToast);
  const [isClassifying, setIsClassifying] = useState(false);
  const [pendingMemo, setPendingMemo] = useState<{
    content: string;
    result: any;
  } | null>(null);

  const recentMemos = memos.slice(0, 3);

  const handleSubmit = async (content: string) => {
    setIsClassifying(true);
    try {
      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const result = await res.json();
      const cat = result.category as Category;

      if (result.confidence >= 0.85) {
        const memo: Memo = {
          id: uuid(),
          content,
          category: cat,
          confidence: result.confidence,
          entities: result.entities || {},
          createdAt: new Date().toISOString(),
        };
        addMemo(memo);
        const meta = categoryMeta[cat];
        showToast(`✓ ${meta.label}에 저장`, meta.color);
      } else {
        setPendingMemo({ content, result });
      }
    } catch {
      showToast('분류 중 오류가 발생했습니다', '#F43F5E');
    } finally {
      setIsClassifying(false);
    }
  };

  const handleCategorySelect = (category: string) => {
    if (!pendingMemo) return;
    const memo: Memo = {
      id: uuid(),
      content: pendingMemo.content,
      category: category as Category,
      confidence: pendingMemo.result.confidence,
      entities: pendingMemo.result.entities || {},
      createdAt: new Date().toISOString(),
    };
    addMemo(memo);
    const meta = categoryMeta[memo.category];
    showToast(`✓ ${meta.label}에 저장`, meta.color);
    setPendingMemo(null);
  };

  const pad = viewMode === 'desktop' ? 'pl-12 pr-8' : 'pl-8 pr-5';

  return (
    <div className="flex flex-col h-full">
      <ToastContainer />

      <div className={`${pad} ${viewMode === 'desktop' ? 'pt-12 pb-6' : 'pt-6 pb-4'}`}>
        <p className="text-[22px] font-bold text-text-primary">
          안녕하세요 선생님 👋
        </p>
        <p className="text-[15px] text-text-secondary mt-1">
          생각나면 툭, 정리는 AI가 척.
        </p>
      </div>

      <div className={`${pad} ${viewMode === 'desktop' ? 'pb-10' : 'pb-8'}`}>
        <MemoInput onSubmit={handleSubmit} isLoading={isClassifying} />
      </div>

      <div className={`${pad} pb-6`}>
        <h2 className="text-[13px] font-medium text-text-tertiary mb-3">
          최근 메모
        </h2>
        <div className="flex flex-col gap-2.5">
          {recentMemos.map((memo) => (
            <MemoCard key={memo.id} memo={memo} compact />
          ))}
        </div>
      </div>

      {pendingMemo && (
        <ClassifySheet
          result={pendingMemo.result}
          onSelect={handleCategorySelect}
          onClose={() => setPendingMemo(null)}
        />
      )}
    </div>
  );
}
