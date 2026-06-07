'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, Calendar, Clock, BookOpen,
  Stethoscope, Info, ArrowLeft, Menu, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminAuth } from '@/components/admin-auth';

const navItems = [
  { href: '/admin', label: 'Panel', icon: LayoutDashboard },
  { href: '/admin/hekimler', label: 'Həkimlər', icon: Users },
  { href: '/admin/cedveller', label: 'Cədvəllər', icon: Calendar },
  { href: '/admin/randevular', label: 'Randevular', icon: Clock },
  { href: '/admin/xidmetler', label: 'Xidmətlər', icon: Stethoscope },
  { href: '/admin/blog', label: 'Bloq', icon: BookOpen },
  { href: '/admin/melumat', label: 'Məlumatlar', icon: Info },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AdminAuth>
      <div className="min-h-screen pt-16 bg-muted/30">
        <div className="lg:hidden fixed top-16 left-0 right-0 z-40 border-b border-border/50 bg-background px-4 h-12 flex items-center">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-muted">
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <span className="ml-3 text-sm font-semibold">Admin Panel</span>
        </div>

        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-30 bg-black/20" onClick={() => setSidebarOpen(false)} />
        )}

        <aside
          className={cn(
            'fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 border-r border-border/50 bg-background transition-transform duration-200 lg:translate-x-0 overflow-y-auto',
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
                      isActive
                      ? 'bg-brand-red/10 text-brand-red'
                      : 'text-muted-foreground hover:bg-muted'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
                Sayta qayıt
              </Link>
            </div>
          </nav>
        </aside>

        <div className="lg:pl-64">
          <div className="pt-12 lg:pt-0">{children}</div>
        </div>
      </div>
    </AdminAuth>
  );
}
