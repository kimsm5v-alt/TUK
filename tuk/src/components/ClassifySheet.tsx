'use client';

import { motion } from 'framer-motion';
import { useViewStore } from '@/lib/store/useViewStore';
import { categoryMeta } from '@/lib/constants/theme';
import type { Category } from '@/lib/constants/theme';
import CategoryIcon from './CategoryIcon';

const ALL_CATEGORIES: Category[] = [
  'observation', 'todo', 'private', 'mindcare', 'lesson', 'communication',
];

interface Props {
  result: { category: string; confidence: number; top3?: { category: Category; score: number }[] };
  onSelect: (cat: string) => void;
  onClose: () => void;
}

export default function ClassifySheet({ result, onSelect, onClose }: Props) {
  const viewMode = useViewStore((s) => s.viewMode);

  const top3: { category: Category; score: number }[] = result.top3
    ? result.top3
    : [
        { category: result.category as Category, score: result.confidence },
        ...ALL_CATEGORIES
          .filter((c) => c !== result.category)
          .slice(0, 2)
          .map((c) => ({ category: c, score: Math.random() * 0.3 })),
      ];

  const categoryButtons = (
    <div className="flex gap-2.5">
      {top3.map(({ category, score }) => {
        const meta = categoryMeta[category];
        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className="flex-1 flex flex-col items-center gap-2 py-4 rounded-2xl border border-divider
                       hover:border-accent hover:bg-accent-bg transition-colors cursor-pointer"
          >
            <CategoryIcon category={category} size={24} color={meta.color} />
            <span className="text-[13px] font-medium text-text-primary">
              {meta.label}
            </span>
            <span className="text-[11px] text-text-tertiary">
              {Math.round(score * 100)}%
            </span>
          </button>
        );
      })}
    </div>
  );

  if (viewMode === 'desktop') {
    return (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/20 z-[80]"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                     w-[400px] bg-bg-primary rounded-3xl z-[90] px-6 py-8 shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
        >
          <h3 className="text-[17px] font-semibold text-text-primary mb-5">
            이 메모, 어디에 넣을까요?
          </h3>
          {categoryButtons}
        </motion.div>
      </>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 z-[80]"
      />
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        exit={{ y: 300 }}
        transition={{ type: 'spring', damping: 18, stiffness: 150 }}
        className="absolute bottom-0 left-0 right-0
                   bg-bg-primary rounded-t-3xl z-[90] px-5 pb-10 pt-4"
      >
        <div className="w-9 h-1 rounded-full bg-bg-tertiary mx-auto mb-5" />
        <h3 className="text-[17px] font-semibold text-text-primary mb-5">
          이 메모, 어디에 넣을까요?
        </h3>
        {categoryButtons}
      </motion.div>
    </>
  );
}
