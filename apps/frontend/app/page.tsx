import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#05060f] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-6 px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Kaiju Studio</p>
        <h1 className="text-4xl font-extrabold md:text-5xl">モダン怪獣スタックの礎</h1>
        <p className="text-lg text-slate-300 max-w-2xl">
          Next.js・AWSサーバレス・Dockerで構築する怪獣エンタメアプリ。ログインすると図鑑やバトル機能にアクセスできます。
        </p>
        <div className="flex flex-col gap-3 md:flex-row">
          <Link href="/dashboard" className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-black">
            ダッシュボードへ
          </Link>
          <Link href="/docs/ARCHITECTURE" className="rounded-full border border-cyan-500 px-6 py-3 text-cyan-300">
            アーキテクチャを見る
          </Link>
        </div>
      </div>
    </main>
  );
}
