import type { Metadata } from 'next';
import { Noto_Sans_JP, DM_Mono } from 'next/font/google';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-noto',
  display: 'swap',
});

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '工事原価・請求管理',
  description: '工事原価・請求 一元管理ダッシュボード',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`h-full ${notoSansJP.variable} ${dmMono.variable}`}>
      <body className="h-full overflow-hidden" style={{ fontFamily: 'var(--font-noto), sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
