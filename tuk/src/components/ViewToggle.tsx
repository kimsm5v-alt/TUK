'use client';

import { Monitor, Smartphone } from 'lucide-react';
import { useViewStore } from '@/lib/store/useViewStore';

export default function ViewToggle() {
  const { viewMode, toggleViewMode } = useViewStore();

  return (
    <button
      onClick={toggleViewMode}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-bg-secondary
                 text-[13px] font-medium text-text-secondary hover:bg-bg-tertiary
                 transition-colors cursor-pointer shrink-0"
    >
      {viewMode === 'desktop' ? (
        <>
          <Smartphone size={16} strokeWidth={2} />
          모바일 뷰
        </>
      ) : (
        <>
          <Monitor size={16} strokeWidth={2} />
          데스크톱 뷰
        </>
      )}
    </button>
  );
}
