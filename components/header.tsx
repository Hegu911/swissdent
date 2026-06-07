'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Ana Səhifə' },
  { href: '/qeydiyyat', label: 'Xidmətlər' },
  { href: '/hekimler', label: 'Həkimlər' },
  { href: '/qalereya', label: 'Qalereya' },
  { href: '/reyhler', label: 'Rəylər' },
  { href: '/blog', label: 'Bloq' },
  { href: '/elaqe', label: 'Əlaqə' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 hidden md:block',
        scrolled
          ? 'bg-black/95 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/50'
          : 'bg-transparent'
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <img src="/logo.png" alt="SWISSDENT by AQS" className="h-10 w-auto transition-transform duration-300 group-hover:scale-105" />
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-brand-red transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:*3200"
            className="hidden lg:flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span className="font-semibold">*3200</span>
          </a>
          <Button className="bg-brand-red hover:bg-red-600 text-white shadow-lg shadow-brand-red/25" asChild>
            <Link href="/qeydiyyat">
              <Calendar className="mr-2 h-4 w-4" />
              Qeydiyyat
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
