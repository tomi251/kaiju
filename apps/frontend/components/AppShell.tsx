import Link from 'next/link';
import type { ReactNode } from 'react';

const navItems = [
  { href: '/dashboard/kaiju', label: '図鑑' },
  { href: '/dashboard/battle', label: 'バトル' },
  { href: '/dashboard/settings', label: '設定' }
];

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#05060f] text-slate-100">
      <header className="border-b border-slate-800 bg-[#080a16]/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold">Kaiju Nexus</span>
          <nav className="flex gap-4 text-sm uppercase tracking-widest text-slate-300">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-cyan-300">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}
