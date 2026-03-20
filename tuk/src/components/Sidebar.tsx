'use client';

import { Home, Archive, Settings } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { key: '/home', label: '홈', icon: Home },
  { key: '/storage', label: '보관함', icon: Archive },
  { key: '/settings', label: '설정', icon: Settings },
] as const;

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[200px] shrink-0 border-r border-divider bg-bg-primary h-full pt-6">
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map(({ key, label, icon: Icon }) => {
          const active = pathname.startsWith(key);

          return (
            <Link
              key={key}
              href={key}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium cursor-pointer transition-colors ${
                active
                  ? 'bg-accent-bg text-accent'
                  : 'text-text-secondary hover:bg-bg-secondary'
              }`}
            >
              <Icon size={20} strokeWidth={2} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
