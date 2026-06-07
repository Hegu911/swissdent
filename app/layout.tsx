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
  metadataBase: new URL('https://swissdent.az'),
  title: 'SWISSDENT by AQS — Bakıda Premium Stomatoloji Klinika',
  description: 'SWISSDENT Stomatoloji Klinika — Bakıda implantologiya, ortodontiya, diş ağardılması, vineer və uşaq stomatologiyası xidmətləri. Müasir avadanlıq və təcrübəli həkimlər.',
  keywords: ['swissdent', 'swissdent bakı', 'stomatoloji klinika bakı', 'diş həkimi bakı', 'implantologiya bakı', 'ortodontiya bakı', 'diş ağardılması', 'premium stomatologiya', 'dental clinic baku', 'diş müalicəsi', 'gülüş dizaynı'],
  openGraph: {
    title: 'SWISSDENT by AQS — Bakıda Premium Stomatoloji Klinika',
    description: 'Bakıda implantologiya, ortodontiya, diş ağardılması, vineer və uşaq stomatologiyası. Müasir avadanlıq və təcrübəli həkimlər.',
    url: 'https://swissdent.az',
    siteName: 'SWISSDENT by AQS',
    locale: 'az_AZ',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'SWISSDENT by AQS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SWISSDENT by AQS — Premium Stomatoloji Klinika',
    description: 'Bakıda implantologiya, ortodontiya, diş ağardılması və estetik stomatologiya.',
    images: ['/logo.png'],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://swissdent.az' },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az" suppressHydrationWarning>
      <body className={`${playfair.variable} ${montserrat.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: 'SWISSDENT by AQS',
              description: 'Bakıda premium stomatoloji klinika — implantologiya, ortodontiya, estetik stomatologiya.',
              url: 'https://swissdent.az',
              image: 'https://swissdent.az/logo.png',
              logo: 'https://swissdent.az/logo.png',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Cavanşir küç.',
                addressLocality: 'Bakı',
                addressCountry: 'AZ',
              },
              telephone: '+994-XX-XXX-XX-XX',
              priceRange: '₼₼₼',
              openingHoursSpecification: [
                { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' },
                { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '16:00' },
              ],
              sameAs: ['https://instagram.com/swissdent.az'],
            }),
          }}
        />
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
