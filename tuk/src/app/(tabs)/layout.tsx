'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useViewStore } from '@/lib/store/useViewStore';
import Sidebar from '@/components/Sidebar';
import TabBar from '@/components/TabBar';
import ViewToggle from '@/components/ViewToggle';
import IPhoneFrame from '@/components/IPhoneFrame';
import ThemeProvider from '@/components/ThemeProvider';

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  const viewMode = useViewStore((s) => s.viewMode);

  return (
    <ThemeProvider>
    <AnimatePresence mode="wait">
      {viewMode === 'desktop' ? (
        <motion.div
          key="desktop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="flex flex-col h-dvh"
        >
          {/* 헤더 */}
          <header className="flex items-center justify-between h-16 px-6 border-b border-divider bg-bg-primary shrink-0">
            <Link href="/home" className="font-logo text-[22px] font-extrabold text-text-primary hover:opacity-80 transition-opacity">
              TUK
            </Link>
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="px-3 py-1.5 rounded-lg text-[13px] font-medium bg-accent-bg text-accent hover:bg-accent/10 transition-colors"
              >
                소개보기
              </Link>
              <ViewToggle />
            </div>
          </header>

          {/* 사이드바 + 메인 */}
          <div className="flex flex-1 overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-auto">
              <div className="max-w-[1100px] h-full">
                {children}
              </div>
            </main>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="mobile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="flex flex-col h-dvh bg-bg-tertiary"
        >
          {/* 모바일 뷰 헤더 */}
          <header className="flex items-center justify-end h-14 px-6 shrink-0">
            <ViewToggle />
          </header>

          {/* 아이폰 프레임 */}
          <IPhoneFrame>
            <div className="relative flex flex-col h-full">
              <div className="flex-1 overflow-auto pb-[72px]">
                {children}
              </div>
              <TabBar />
            </div>
          </IPhoneFrame>

          {/* 하단 여백 */}
          <div className="h-6 shrink-0" />
        </motion.div>
      )}
    </AnimatePresence>
    </ThemeProvider>
  );
}
