import { AppShell } from '@/components/AppShell';

const mockLogs = [
  {
    id: 'b1',
    kaiju: 'メガドン',
    opponent: 'サンダージャック',
    result: 'win',
    notes: '雷禍の奔流で圧勝'
  },
  {
    id: 'b2',
    kaiju: 'フロストラ',
    opponent: 'マグマチャンプ',
    result: 'lose',
    notes: '属性相性で不利'
  }
];

export default function BattlePage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <header>
          <p className="text-sm uppercase text-slate-400">バトル</p>
          <h1 className="text-2xl font-bold">バトルログと対戦申請</h1>
          <p className="text-slate-400">API実装後はここで対戦結果を記録・参照します。</p>
        </header>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="block text-sm text-slate-400">使用する怪獣</label>
              <select className="mt-1 w-full rounded-lg bg-slate-800/60 p-2">
                <option>メガドン</option>
                <option>フロストラ</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-slate-400">対戦相手</label>
              <input className="mt-1 w-full rounded-lg bg-slate-800/60 p-2" placeholder="相手の怪獣名" />
            </div>
          </div>
          <button className="mt-4 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-black">
            バトル開始（モック）
          </button>
        </section>

        <section>
          <p className="text-sm text-slate-400">最近のログ</p>
          <div className="mt-2 space-y-3">
            {mockLogs.map((log) => (
              <article
                key={log.id}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-3 text-sm text-slate-300"
              >
                <div className="flex items-center justify-between">
                  <span>
                    {log.kaiju} vs {log.opponent}
                  </span>
                  <span className={log.result === 'win' ? 'text-green-400' : 'text-red-400'}>{log.result}</span>
                </div>
                <p>{log.notes}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
