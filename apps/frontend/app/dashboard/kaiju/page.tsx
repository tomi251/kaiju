import { AppShell } from '@/components/AppShell';

const mockKaiju = [
  {
    id: '1',
    name: 'メガドン',
    element: '雷霆',
    size: '超大型',
    lore: '天を裂く雷鳴とともに現れ、人類の電力網を吸収する。'
  },
  {
    id: '2',
    name: 'フロストラ',
    element: '冷気',
    size: '大型',
    lore: '氷晶の翼を広げ、気候を数秒で極寒へ変える。'
  }
];

export default function KaijuPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <header>
          <p className="text-sm uppercase text-slate-400">図鑑</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold">怪獣コレクション</h1>
            <button className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-black">
              怪獣を召喚
            </button>
          </div>
          <p className="text-slate-400">
            召喚した怪獣を一覧表示します。正式実装ではAPIからデータを取得します。
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {mockKaiju.map((kaiju) => (
            <article key={kaiju.id} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">{kaiju.name}</h2>
                  <p className="text-sm text-cyan-300">{kaiju.element} / {kaiju.size}</p>
                </div>
                <button className="text-sm text-slate-400 hover:text-red-400">削除</button>
              </div>
              <p className="mt-3 text-slate-200">{kaiju.lore}</p>
            </article>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
