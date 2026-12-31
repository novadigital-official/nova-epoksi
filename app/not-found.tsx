import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <p className="text-5xl font-bold text-amber-400">404</p>
        <h1 className="text-2xl font-semibold">Sayfa bulunamadı</h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Aradığınız sayfa taşınmış veya kaldırılmış olabilir. Ana sayfadan epoksi ve beton silim hizmetlerimizi inceleyebilirsiniz.
        </p>
        <Link href="/" className="inline-flex px-6 py-3 rounded-lg bg-amber-500 text-zinc-950 text-sm font-semibold">
          Ana Sayfaya Dön
        </Link>
      </div>
    </main>
  );
}
