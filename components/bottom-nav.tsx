'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Stethoscope, Users, Image as ImageIcon, Phone, BookOpen, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

const items = [
  { href: '/', label: 'Ana Səh.', icon: Home },
  { href: '/xidmetler', label: 'Xidm.', icon: Stethoscope },
  { href: '/hekimler', label: 'Həkim', icon: Users },
  { href: '/qalereya', label: 'Qaler.', icon: ImageIcon },
  { href: '/reyhler', label: 'Rəylər', icon: Star },
  { href: '/blog', label: 'Bloq', icon: BookOpen },
  { href: '/elaqe', label: 'Əlaqə', icon: Phone },
];

export function BottomNav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => {
      const current = window.scrollY;
      const el = navRef.current;
      if (!el) return;
      if (current > lastScroll && current > 80) {
        el.classList.add('translate-y-full');
      } else {
        el.classList.remove('translate-y-full');
      }
      lastScroll = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-black/95 backdrop-blur-2xl transition-transform duration-500"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center justify-between px-1 py-1">
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== '/' && pathname.startsWith(item.href.replace('/#', '/')));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-0 px-1.5 py-1.5 rounded-xl transition-all duration-200 min-w-0 flex-1',
                active
                  ? 'text-brand-red'
                  : 'text-white/40 hover:text-white/70'
              )}
            >
              <div
                className={cn(
                  'flex items-center justify-center rounded-xl p-1 transition-all duration-200',
                  active && 'bg-brand-red/15'
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={active ? 2.5 : 1.5} />
              </div>
              <span className="text-[9px] font-medium leading-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
