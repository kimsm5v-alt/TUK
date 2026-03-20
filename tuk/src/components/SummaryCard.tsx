'use client';

import { motion } from 'framer-motion';
import { Copy, X, Sparkles } from 'lucide-react';
import { useToastStore } from '@/lib/store/useToastStore';

interface Props {
  summary: string;
  onClose: () => void;
  title?: string;
}

export default function SummaryCard({ summary, onClose, title = 'AI 요약' }: Props) {
  const showToast = useToastStore((s) => s.showToast);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      showToast('요약이 복사되었습니다');
    } catch {
      showToast('복사에 실패했습니다');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl p-4 mb-3"
      style={{ backgroundColor: 'var(--teal-bg)' }}
    >
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          <Sparkles size={14} style={{ color: 'var(--cat-observation)' }} />
          <span className="text-[13px] font-medium" style={{ color: 'var(--cat-observation)' }}>
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg hover:bg-black/5 transition-colors"
          >
            <Copy size={14} style={{ color: 'var(--cat-observation)' }} />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-black/5 transition-colors"
          >
            <X size={14} className="text-text-secondary" />
          </button>
        </div>
      </div>

      {/* 요약 내용 */}
      <p className="text-[15px] leading-[22px] text-text-primary">
        {summary}
      </p>
    </motion.div>
  );
}
