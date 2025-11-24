import { AppShell } from '@/components/AppShell';
import Link from 'next/link';

const sections = [
  {
    title: '図鑑',
    description: '召喚した怪獣のコレクション。AI説明付きで閲覧・削除が可能。',
    href: '/dashboard/kaiju'
  },
  {
    title: 'バトル',
    description: '自分の怪獣を選び、他ユーザーまたはNPCと対戦してログを記録。',
    href: '/dashboard/battle'
  },
  {
    title: '設定',
    description: 'プロフィール編集やログアウトなどのユーザー設定を管理。',
    href: '/dashboard/settings'
  }
];

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase text-slate-400">Dashboard</p>
          <h1 className="text-3xl font-bold">怪獣スタジオへようこそ</h1>
          <p className="text-slate-400">
            召喚〜バトル〜設定まで、左のナビゲーションから各機能へアクセスできます。
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 hover:border-cyan-400"
            >
              <p className="text-sm text-cyan-300">{section.title}</p>
              <p className="text-slate-300">{section.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
