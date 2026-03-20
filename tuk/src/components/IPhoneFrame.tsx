'use client';

interface Props {
  children: React.ReactNode;
}

export default function IPhoneFrame({ children }: Props) {
  return (
    <div className="flex items-center justify-center flex-1 bg-bg-tertiary">
      <div className="relative w-[390px] h-[844px] bg-bg-primary rounded-[50px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden border-[8px] border-[#1a1a1a]">
        {/* 노치 (Dynamic Island) */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-[#1a1a1a] rounded-full z-50" />

        {/* 스테이터스 바 영역 */}
        <div className="h-[59px] flex items-end justify-between px-8 pb-1">
          <span className="text-[15px] font-semibold text-text-primary">9:41</span>
          <div className="flex gap-1.5 items-center">
            <div className="w-[17px] h-[10px] rounded-sm border border-text-primary relative">
              <div className="absolute inset-[1.5px] bg-text-primary rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* 콘텐츠 영역 */}
        <div className="relative h-[calc(100%-59px-34px)] overflow-hidden">
          {children}
        </div>

        {/* 홈 인디케이터 */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-text-primary rounded-full opacity-20" />
      </div>
    </div>
  );
}
