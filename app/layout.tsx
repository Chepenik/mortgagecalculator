import type { Metadata } from "next";
import { Inter } from "next/font/google";
import './globals.css';
import { ThemeProvider } from "next-themes";
import { SITE_URL } from "./site";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mortgage vs Bitcoin Calculator | Sound Money Mortgage',
  description: 'Free mortgage calculator with amortization, extra payments and equity charts. Compare buying a home with putting the down payment into Bitcoin.',
  keywords: 'mortgage calculator, mortgage vs bitcoin, bitcoin mortgage calculator, sound money, free mortgage calculator, loan calculator, amortization schedule, monthly payment calculator, mortgage payment calculator, home loan calculator, interest calculator, financial planning, bitcoin',
  authors: [{ name: 'Conor Chepenik', url: 'https://www.binmucker.com' }],
  creator: 'Conor Chepenik',
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Mortgage vs Bitcoin Calculator | Sound Money Mortgage',
    description: 'Work out your mortgage payment, see the full amortization, and compare home equity with holding the down payment in Bitcoin.',
    url: '/',
    siteName: 'Sound Money Mortgage',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://i.nostr.build/FJegWmejLseJPFC6.png',
        width: 1200,
        height: 630,
        alt: 'Sound Money Mortgage - Bitcoin vs Home Equity Wealth Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mortgage vs Bitcoin Calculator | Sound Money Mortgage',
    description: 'Work out your mortgage payment and compare home equity with holding the down payment in Bitcoin.',
    creator: '@conorchepenik',
    images: ['https://i.nostr.build/FJegWmejLseJPFC6.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Sound Money Mortgage',
    description: 'Free mortgage calculator with amortization schedules, payment breakdowns, equity charts and a Bitcoin comparison',
    url: SITE_URL,
    applicationCategory: 'FinanceApplication',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}