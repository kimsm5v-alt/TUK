'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import ThemeProvider from '@/components/ThemeProvider';

// 기능 카드 데이터
const features = [
  {
    emoji: '✏️',
    bg: 'var(--teal-bg)',
    title: '툭 던지기',
    desc: '한 줄이든 열 줄이든,\n형식 없이 던지세요.',
  },
  {
    emoji: '🤖',
    bg: 'var(--cat-todo-bg)',
    title: 'AI 자동 분류',
    desc: '학생 관찰, 할 일, 수업 아이디어...\nAI가 알아서 분류합니다.',
  },
  {
    emoji: '📊',
    bg: 'var(--cat-lesson-bg)',
    title: 'AI 요약',
    desc: '메모가 쌓이면\n핵심만 뽑아드립니다.',
  },
  {
    emoji: '🔒',
    bg: 'var(--cat-private-bg)',
    title: '비밀 보호',
    desc: '민감한 기록은\n잠금으로 안전하게.',
  },
];

// 프로그레스 바 데이터
const progressBars = [
  { label: '학생 관찰', pct: 93, highlight: true },
  { label: '할 일', pct: 4, highlight: false },
  { label: '외부 소통', pct: 3, highlight: false },
];

export default function LandingPage() {
  const router = useRouter();

  const handleStart = () => {
    router.push('/home');
  };

  // 스크롤 시 reveal 애니메이션 variants
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <ThemeProvider>
      <div className="min-h-dvh bg-white overflow-y-auto scroll-smooth">
        {/* ===== 섹션 1: 히어로 ===== */}
        <section className="min-h-dvh flex items-center justify-center px-6 relative bg-white">
          <div className="max-w-[960px] w-full text-center">
            {/* 로고 */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-logo text-[48px] md:text-[64px] font-black tracking-wide mb-6"
              style={{ color: 'var(--teal)' }}
            >
              TUK
            </motion.h1>

            {/* 페인 포인트 */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="text-[16px] md:text-[18px] text-text-secondary leading-relaxed mb-1.5"
            >
              노션, 메모장, 카톡 나에게 보내기...
              <br />
              <strong className="text-text-primary font-bold">이제 그만 흩어지세요.</strong>
            </motion.p>

            {/* 태그라인 */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-[24px] md:text-[28px] font-bold text-text-primary mb-12"
            >
              생각나면 <span style={{ color: 'var(--teal)' }}>툭</span>, 정리는 AI가{' '}
              <span style={{ color: 'var(--teal)' }}>척</span>.
            </motion.p>

            {/* 스크롤 힌트 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-[13px] text-text-tertiary">스크롤해보세요</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="w-5 h-5 border-r-2 border-b-2 border-text-tertiary rotate-45"
              />
            </motion.div>
          </div>
        </section>

        {/* ===== 섹션 2: Features ===== */}
        <section className="min-h-dvh flex items-center justify-center px-6 py-20 bg-bg-secondary">
          <div className="max-w-[960px] w-full text-center">
            {/* 섹션 레이블 */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12px] font-bold tracking-[3px] uppercase mb-3"
              style={{ color: 'var(--teal)' }}
            >
              Features
            </motion.p>

            {/* 섹션 타이틀 */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="text-[28px] md:text-[40px] font-black text-text-primary mb-10 leading-tight"
            >
              이런 걸 해줍니다.
            </motion.h2>

            {/* 기능 카드 그리드 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  variants={revealVariants}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.1 }}
                  whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(0,0,0,0.06)' }}
                  className="bg-white rounded-[20px] p-8 text-center border border-divider transition-all cursor-default"
                >
                  {/* 아이콘 */}
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl"
                    style={{ backgroundColor: f.bg }}
                  >
                    {f.emoji}
                  </div>
                  <h3 className="text-[16px] font-bold text-text-primary mb-1.5">{f.title}</h3>
                  <p className="text-[13px] text-text-secondary leading-relaxed whitespace-pre-line">
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== 섹션 3: Flow ===== */}
        <section className="min-h-dvh flex items-center justify-center px-6 py-20 bg-white">
          <div className="max-w-[960px] w-full text-center">
            {/* 섹션 레이블 */}
            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12px] font-bold tracking-[3px] uppercase mb-3"
              style={{ color: 'var(--teal)' }}
            >
              How it works
            </motion.p>

            {/* 섹션 타이틀 */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="text-[28px] md:text-[40px] font-black text-text-primary mb-12 leading-tight"
            >
              이렇게 동작합니다.
            </motion.h2>

            {/* 플로우 카드 */}
            <div className="flex flex-col md:flex-row items-stretch justify-center gap-0">
              {/* Step 1: 입력 */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="flex-1 max-w-[280px] mx-auto md:mx-0"
              >
                <div className="bg-white border border-divider rounded-[20px] p-7 h-full flex flex-col hover:shadow-lg hover:border-transparent transition-all">
                  {/* 번호 뱃지 */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-extrabold text-white mb-3"
                    style={{ backgroundColor: 'var(--teal)' }}
                  >
                    1
                  </div>
                  <h3 className="text-[16px] font-bold text-text-primary mb-4">입력</h3>

                  {/* 미니 입력창 UI */}
                  <div className="bg-bg-secondary rounded-xl p-3.5 relative min-h-[80px] mb-3">
                    <p className="text-[13px] text-text-primary leading-relaxed text-left">
                      "철수 오늘 수학 시간에
                      <br />
                      친구 풀이 도와줌"
                    </p>
                    <div className="absolute bottom-2.5 left-3.5 flex gap-2 opacity-30 text-[14px]">
                      <span>📷</span>
                      <span>🎤</span>
                    </div>
                    <div
                      className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-extrabold text-white"
                      style={{ backgroundColor: 'var(--teal)' }}
                    >
                      툭
                    </div>
                  </div>

                  <p className="text-[12px] text-text-tertiary mt-auto">
                    떠오르는 대로 적고, 툭 누르면 끝.
                  </p>
                </div>
              </motion.div>

              {/* 커넥터 1 */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="flex items-center justify-center w-12 h-8 md:h-auto md:w-12 shrink-0 rotate-90 md:rotate-0"
              >
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span
                    className="w-0 h-0 opacity-60"
                    style={{
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent',
                      borderLeft: '8px solid var(--teal)',
                    }}
                  />
                </div>
              </motion.div>

              {/* Step 2: AI 분류 */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="flex-1 max-w-[280px] mx-auto md:mx-0"
              >
                <div className="bg-white border border-divider rounded-[20px] p-7 h-full flex flex-col hover:shadow-lg hover:border-transparent transition-all">
                  {/* 번호 뱃지 */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-extrabold text-white mb-3"
                    style={{ backgroundColor: 'var(--teal)' }}
                  >
                    2
                  </div>
                  <h3 className="text-[16px] font-bold text-text-primary mb-4">AI 분류</h3>

                  {/* 프로그레스 바 */}
                  <div className="space-y-2.5 mb-3">
                    {progressBars.map((bar) => (
                      <div key={bar.label} className="flex items-center gap-2">
                        <span
                          className={`text-[11px] w-14 text-right shrink-0 ${
                            bar.highlight ? 'font-semibold text-text-primary' : 'text-text-secondary'
                          }`}
                        >
                          {bar.label}
                        </span>
                        <div className="flex-1 h-2 bg-bg-tertiary rounded overflow-hidden">
                          <div
                            className="h-full rounded"
                            style={{
                              width: `${bar.pct}%`,
                              backgroundColor: bar.highlight ? 'var(--teal)' : 'var(--text-tertiary)',
                            }}
                          />
                        </div>
                        <span
                          className={`text-[11px] w-8 text-right shrink-0 ${
                            bar.highlight ? 'font-semibold' : ''
                          }`}
                          style={{ color: bar.highlight ? 'var(--teal)' : 'var(--text-secondary)' }}
                        >
                          {bar.pct}%
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[12px] text-text-tertiary mt-auto">
                    AI가 맥락을 읽고 카테고리를 판단합니다.
                  </p>
                </div>
              </motion.div>

              {/* 커넥터 2 */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                className="flex items-center justify-center w-12 h-8 md:h-auto md:w-12 shrink-0 rotate-90 md:rotate-0"
              >
                <div className="flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span className="w-1 h-1 rounded-full opacity-40" style={{ backgroundColor: 'var(--teal)' }} />
                  <span
                    className="w-0 h-0 opacity-60"
                    style={{
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent',
                      borderLeft: '8px solid var(--teal)',
                    }}
                  />
                </div>
              </motion.div>

              {/* Step 3: 정리 완료 */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={revealVariants}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                className="flex-1 max-w-[280px] mx-auto md:mx-0"
              >
                <div className="bg-white border border-divider rounded-[20px] p-7 h-full flex flex-col hover:shadow-lg hover:border-transparent transition-all">
                  {/* 번호 뱃지 */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[14px] font-extrabold text-white mb-3"
                    style={{ backgroundColor: 'var(--teal)' }}
                  >
                    3
                  </div>
                  <h3 className="text-[16px] font-bold text-text-primary mb-4">정리 완료</h3>

                  {/* 결과 카드 */}
                  <div className="rounded-xl p-4 mb-3" style={{ backgroundColor: 'var(--teal-bg)' }}>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: 'var(--teal)' }}
                      >
                        <Check size={12} className="text-white" strokeWidth={3} />
                      </div>
                      <span className="text-[13px] font-semibold" style={{ color: '#085041' }}>
                        학생 관찰에 저장됨
                      </span>
                    </div>
                    <p className="text-[11px] ml-6" style={{ color: 'var(--teal)' }}>
                      → 철수 타임라인에 추가
                    </p>
                  </div>

                  {/* 미니 메모 카드 */}
                  <div className="bg-bg-secondary rounded-[10px] p-3">
                    <div className="flex items-center gap-1.5 mb-1">
                      <span
                        className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--teal-bg)', color: '#085041' }}
                      >
                        학생 관찰
                      </span>
                      <span className="text-[10px] text-text-tertiary">방금 전</span>
                    </div>
                    <p className="text-[12px] text-text-primary">철수 오늘 수학 시간에 친구 풀이 도와줌</p>
                  </div>

                  <p className="text-[12px] text-text-tertiary mt-auto pt-2">
                    자동으로 정리되고, 언제든 꺼내볼 수 있어요.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== 섹션 4: CTA ===== */}
        <section
          className="min-h-[50dvh] flex items-center justify-center px-6 py-20"
          style={{
            background: 'linear-gradient(180deg, #fff 0%, var(--teal-bg) 100%)',
          }}
        >
          <div className="max-w-[960px] w-full text-center">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[24px] md:text-[36px] font-black text-text-primary mb-4"
            >
              지금 바로 시작해보세요.
            </motion.h2>

            <motion.button
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              onClick={handleStart}
              whileHover={{ scale: 1.02, backgroundColor: '#12C4A6' }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center px-14 py-4 text-[17px] font-bold text-white rounded-full cursor-pointer mb-3 transition-colors"
              style={{ backgroundColor: 'var(--teal)' }}
            >
              시작하기
            </motion.button>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={revealVariants}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-[14px] text-text-tertiary"
            >
              한 줄만 던져보세요. 나머지는 AI가.
            </motion.p>
          </div>
        </section>
      </div>
    </ThemeProvider>
  );
}
