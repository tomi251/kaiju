import { AppShell } from '@/components/AppShell';

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <header>
          <p className="text-sm uppercase text-slate-400">設定</p>
          <h1 className="text-2xl font-bold">ユーザープロフィール</h1>
          <p className="text-slate-400">正式実装ではここでdisplayNameなどを編集します。</p>
        </header>

        <section className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <div>
            <label className="block text-sm text-slate-400">表示名</label>
            <input className="mt-1 w-full rounded-lg bg-slate-800/60 p-2" placeholder="KaijuMaster" />
          </div>
          <button className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-black">保存（モック）</button>
          <hr className="border-slate-800" />
          <button className="text-sm text-red-400">ログアウト（モック）</button>
        </section>
      </div>
    </AppShell>
  );
}
