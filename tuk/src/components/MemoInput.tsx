'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Mic } from 'lucide-react';
import { useToastStore } from '@/lib/store/useToastStore';
import { springs } from '@/lib/constants/theme';

interface Props {
  onSubmit: (content: string) => void;
  isLoading?: boolean;
}

export default function MemoInput({ onSubmit, isLoading }: Props) {
  const [text, setText] = useState('');
  const [bounceKey, setBounceKey] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const showToast = useToastStore((s) => s.showToast);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    // 바운스 애니메이션 트리거
    setBounceKey((k) => k + 1);
    setText('');
    onSubmit(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleStubButton = (label: string) => {
    showToast(`${label}은 다음 업데이트에서 만나요!`);
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={bounceKey}
          initial={bounceKey > 0 ? { y: 0, opacity: 1 } : false}
          animate={bounceKey > 0 ? { y: [-30, 0], opacity: [0.5, 1] } : {}}
          transition={springs.sendBounce}
          className="relative flex items-start h-48 rounded-2xl bg-bg-secondary
                     focus-within:ring-1 focus-within:ring-accent transition-shadow"
        >
          {/* 입력 필드 */}
          <textarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="지금 떠오른 걸 '툭' 던져보세요."
            className="flex-1 h-full bg-transparent text-[16px] text-text-primary
                       placeholder:text-text-tertiary outline-none px-4 pt-4 pb-3 resize-none"
          />

          {/* 하단 툴바: 아이콘 + 전송 버튼 */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => handleStubButton('사진 입력')}
                className="p-1.5 text-text-tertiary hover:text-text-secondary cursor-pointer"
              >
                <Camera size={20} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => handleStubButton('음성 입력')}
                className="p-1.5 text-text-tertiary hover:text-text-secondary cursor-pointer"
              >
                <Mic size={20} strokeWidth={2} />
              </button>
            </div>

            <motion.button
              initial={{ opacity: 0.5, scale: 0.9 }}
              animate={{
                opacity: text.trim().length > 0 ? 1 : 0.5,
                scale: text.trim().length > 0 ? 1 : 0.9
              }}
              whileHover={text.trim().length > 0 ? { scale: 1.05 } : {}}
              whileTap={text.trim().length > 0 ? { scale: 0.95 } : {}}
              transition={{ duration: 0.15 }}
              onClick={handleSubmit}
              disabled={isLoading || text.trim().length === 0}
              className="px-4 py-2 rounded-xl text-white font-semibold text-[15px]
                         shrink-0 cursor-pointer disabled:cursor-not-allowed"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              툭
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
