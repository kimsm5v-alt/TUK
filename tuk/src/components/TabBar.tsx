'use client';

import { Home, Archive, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const tabs = [
  { key: '/home', label: '홈', icon: Home },
  { key: '/storage', label: '보관함', icon: Archive },
  { key: '/settings', label: '설정', icon: Settings },
] as const;

export default function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-bg-primary border-t border-divider z-[100]">
      <div className="flex items-center justify-around h-[72px] pb-4">
        {tabs.map(({ key, label, icon: Icon }) => {
          const active = pathname.startsWith(key);

          return (
            <Link
              key={key}
              href={key}
              className="flex flex-col items-center gap-1 pt-2 cursor-pointer"
            >
              <Icon
                size={24}
                strokeWidth={2}
                className={active ? 'text-accent' : 'text-text-tertiary'}
              />
              <span
                className={`text-[11px] font-medium leading-[14px] ${
                  active ? 'text-accent' : 'text-text-tertiary'
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
