'use client';

import Link from 'next/link';

export function MobileTopBar() {
  return (
    <div className="md:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14 bg-black/95 backdrop-blur-xl border-b border-white/10">
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <img src="/logo.png" alt="SWISSDENT by AQS" className="h-8 w-auto" />
      </Link>
    </div>
  );
}
