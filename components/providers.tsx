'use client';

import { ThemeProvider } from 'next-themes';
import { ClinicProvider } from '@/context/clinic-context';
import { type ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <ClinicProvider>{children}</ClinicProvider>
    </ThemeProvider>
  );
}
