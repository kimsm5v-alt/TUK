'use client';

import { Home, Archive, Settings } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { key: '/', label: '홈', icon: Home },
  { key: '/storage', label: '보관함', icon: Archive },
  { key: '/settings', label: '설정', icon: Settings },
] as const;

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="w-[200px] shrink-0 border-r border-divider bg-bg-primary h-full pt-6">
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(({ key, label, icon: Icon }) => {
          const isHome = key === '/' && pathname === '/';
          const active = isHome || (key !== '/' && pathname.startsWith(key));

          return (
            <button
              key={key}
              onClick={() => router.push(key)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
                active
                  ? 'bg-accent-bg text-accent'
                  : 'text-text-secondary hover:bg-bg-secondary'
              }`}
            >
              <Icon size={20} strokeWidth={2} />
              {label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
