import { Metadata } from 'next';
import Link from 'next/link';
import LeadWizard from '../../components/LeadWizard';
import BeforeAfterSlider from '../../components/BeforeAfterSlider';
import TrustBadges from '../../components/TrustBadges';

export const metadata: Metadata = {
  title: 'Kepez Epoksi Zemin Kaplama | Sanayi, Oto Servis & Depo Zemini — Nova Epoksi',
  description: 'Antalya Kepez Akdeniz Sanayi Sitesi, depo, fabrika ve oto servisler için ağır yük multilayer epoksi zemin kaplama, beton silim ve poliüretan uygulama. Ücretsiz lazerli keşif: 0507 087 17 89.',
  keywords: ['kepez epoksi zemin', 'akdeniz sanayi epoksi', 'kepez oto servis epoksi kaplama', 'kepez beton silim', 'antalya kepez zemin kaplama'],
  alternates: {
    canonical: 'https://www.antalyaepoksizemin.com.tr/kepez-epoksi-zemin',
  },
};

export default function KepezEpoksiPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-slate-900 text-white py-4 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 text-slate-950 font-black rounded-xl flex items-center justify-center text-xl shadow-md">
            🏭
          </div>
          <div>
            <span className="font-extrabold text-lg block leading-none">Nova<span className="text-amber-400">Epoksi</span></span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">KEPEZ & AKDENİZ SANAYİ BÖLGESİ</span>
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
            href="https://wa.me/905070871789?text=Merhaba%20Kepez%20bölgesi%20için%20epoksi%20zemin%20keşif%20ve%20fiyat%20teklifi%20almak%20istiyorum"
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-200 mb-4">
              📍 KEPEZ / AKDENİZ SANAYİ / KÜLTÜR / ALTINOVA DEPO HATTI
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight mb-4">
              Kepez Epoksi Zemin & <span className="text-blue-600">Endüstriyel Beton Silim</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed">
              Akdeniz Sanayi Sitesi oto ekspertiz/servis istasyonları, Altınova lojistik depoları, soğuk hava tesisleri ve imalathaneler için yağa, kimyasala ve forklift yüküne dayanıklı garantili epoksi zemin sistemleri.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 font-semibold mb-6">
              <li>✓ Oto Servis & Ekspertiz Kaymaz Portakal Kabuğu Epoksi</li>
              <li>✓ Altınova Lojistik Depo Tozumaz Lityum Silikat & Beton Silim</li>
              <li>✓ Kepez Merkezde Aynı Gün Ücretsiz Nem & Lazer Ölçümü</li>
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
