'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useToastStore } from '@/lib/store/useToastStore';
import { useViewStore } from '@/lib/store/useViewStore';
import { springs } from '@/lib/constants/theme';

export default function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const viewMode = useViewStore((s) => s.viewMode);

  // 데스크톱: 우측 상단, 모바일: 상단 중앙
  const positionClass =
    viewMode === 'desktop'
      ? 'fixed top-20 right-8 z-[100] flex flex-col gap-2 w-[300px]'
      : 'absolute top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[calc(100%-40px)]';

  return (
    <div className={positionClass}>
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={springs.toast}
            className="flex items-center gap-2.5 h-12 px-4 rounded-3xl bg-bg-secondary shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
          >
            {toast.dotColor && (
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: toast.dotColor }}
              />
            )}
            <span className="text-[13px] text-text-primary font-medium">
              {toast.message}
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
