import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { MobileTopBar } from '@/components/mobile-top-bar';
import { Footer } from '@/components/footer';

const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: 'SWISSDENT by AQS — Premium Stomatoloji Mərkəz',
  description: 'Bakıda ən yaxşı premium stomatoloji klinika. İsveçrə keyfiyyətində implantologiya, estetik stomatologiya, ortodontiya.',
  keywords: ['swissdent', 'dental clinic baku', 'premium dentistry', 'stomatoloji bakı', 'diş həkimi'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" suppressHydrationWarning>
      <body className={`${playfair.variable} ${montserrat.variable}`}>
        <Providers>
          <div className="flex min-h-screen flex-col pb-16 md:pb-0">
            <Header />
            <MobileTopBar />
            <main className="flex-1 pt-14 md:pt-0">{children}</main>
            <Footer />
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
