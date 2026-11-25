import { Metadata } from 'next';
import Link from 'next/link';
import LeadWizard from '../../components/LeadWizard';
import BeforeAfterSlider from '../../components/BeforeAfterSlider';
import TrustBadges from '../../components/TrustBadges';

export const metadata: Metadata = {
  title: 'Konyaaltı Epoksi Zemin Kaplama | Site Otoparkı & Villa Garaj Zemini — Nova Epoksi',
  description: 'Antalya Konyaaltı (Hurma, Liman, Uncalı, Gürsu, Molla Yusuf) lüks site kapalı otoparkları, villa garajları ve ticari işletmeler için garantili epoksi ve poliüretan zemin kaplama.',
  keywords: ['konyaaltı epoksi', 'konyaaltı otopark epoksi', 'villa garaj epoksi antalya', 'uncalı site otopark zemin kaplama'],
  alternates: {
    canonical: 'https://www.antalyaepoksizemin.com.tr/konyaalti-epoksi-zemin',
  },
};

export default function KonyaaltiEpoksiPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-slate-900 text-white py-4 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 text-white font-black rounded-xl flex items-center justify-center text-xl shadow-md">
            🏢
          </div>
          <div>
            <span className="font-extrabold text-lg block leading-none">Nova<span className="text-blue-400">Epoksi</span></span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">KONYAALTI VİLLA & OTOPARK ÇÖZÜMLERİ</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="tel:+905070871789"
            className="hidden sm:inline-flex bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700"
          >
            📞 0507 087 17 89
          </a>
          <a
            href="https://wa.me/905070871789?text=Merhaba%20Konyaaltı%20bölgesi%20için%20epoksi%20zemin%20keşif%20ve%20fiyat%20teklifi%20almak%20istiyorum"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md"
          >
            <span>🟢 Hızlı Keşif İste</span>
          </a>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-blue-100 text-blue-800 border border-blue-200 mb-4">
              📍 KONYAALTI / LİMAN / HURMA / UNCALI / MOLLA YUSUF
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight mb-4">
              Konyaaltı Otopark, Villa Garaj & <span className="text-blue-600">Dekoratif Epoksi</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed">
              Konyaaltı bölgesindeki rezidans kapalı otoparkları, özel villa garajları, spor salonları ve kafeler için UV dayanımlı poliüretan, şerit çizgili kaymaz otopark epoksisi ve pürüzsüz self-leveling kaplama.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 font-semibold mb-6">
              <li>✓ Site Yöneticilerine Özel Kapalı Otopark & Rampa Kaymaz Epoksi</li>
              <li>✓ Özel Villa Garajları İçin Tozumaz, Kolay Silinebilir Parlak Zemin</li>
              <li>✓ Sahil Nemine Karşı Negatif Su Basıncı Bariyerli Astar Sistemi</li>
            </ul>
          </div>

          <div>
            <LeadWizard defaultSource="ORGANIC_SEO" />
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <BeforeAfterSlider />
      </section>

      <section className="py-10 px-4 sm:px-8 max-w-7xl mx-auto">
        <TrustBadges />
      </section>
    </main>
  );
}
