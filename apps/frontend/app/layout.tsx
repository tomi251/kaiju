import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Kaiju Nexus',
  description: 'Kaiju-themed entertainment app stack built with Next.js'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
