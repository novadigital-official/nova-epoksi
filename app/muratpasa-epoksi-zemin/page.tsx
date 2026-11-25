import { Metadata } from 'next';
import Link from 'next/link';
import LeadWizard from '../../components/LeadWizard';
import BeforeAfterSlider from '../../components/BeforeAfterSlider';
import TrustBadges from '../../components/TrustBadges';

export const metadata: Metadata = {
  title: 'Muratpaşa & Lara Epoksi Zemin | Klinik, Otel Mutfak & Showroom — Nova Epoksi',
  description: 'Antalya Muratpaşa, Lara ve Kundu otelleri, özel klinikler, restoran mutfakları ve mağazalar için antibakteriyel hijyenik self-leveling epoksi ve HACCP uyumlu poliüretan zemin kaplama.',
  keywords: ['muratpaşa epoksi', 'lara epoksi zemin', 'klinik antibakteriyel epoksi antalya', 'otel mutfak poliüretan zemin'],
  alternates: {
    canonical: 'https://www.antalyaepoksizemin.com.tr/muratpasa-epoksi-zemin',
  },
};

export default function MuratpasaEpoksiPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <header className="sticky top-0 z-50 bg-slate-900 text-white py-4 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 text-slate-950 font-black rounded-xl flex items-center justify-center text-xl shadow-md">
            🏨
          </div>
          <div>
            <span className="font-extrabold text-lg block leading-none">Nova<span className="text-emerald-400">Epoksi</span></span>
            <span className="text-[10px] text-slate-400 font-bold uppercase">MURATPAŞA • LARA • KUNDU HİJYENİK ZEMİN</span>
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
            href="https://wa.me/905070871789?text=Merhaba%20Muratpaşa-Lara%20bölgesi%20için%20epoksi%20zemin%20keşif%20ve%20fiyat%20teklifi%20almak%20istiyorum"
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
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black bg-emerald-100 text-emerald-900 border border-emerald-200 mb-4">
              📍 MURATPAŞA / LARA / KUNDU OTEL & KLİNİK HATTI
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-tight mb-4">
              Muratpaşa & Lara <span className="text-emerald-600">Hijyenik Epoksi & Poliüretan</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg mb-6 leading-relaxed">
              Lara ve Muratpaşa’daki diş/estetik klinikleri, Kundu 5 yıldızlı otel mutfakları, soğuk odalar ve kurumsal showroom’lar için derzsiz antibakteriyel self-leveling epoksi ve termal şok dayanımlı poliüretan beton.
            </p>
            <ul className="space-y-2 text-sm text-slate-700 font-semibold mb-6">
              <li>✓ Sağlık Bakanlığı Denetimlerine Uygun Derzsiz Antibakteriyel Klinik Zemini</li>
              <li>✓ Otel Mutfak & Çamaşırhaneleri İçin Sıcak Suya Dayanıklı Poliüretan</li>
              <li>✓ İşletme Kapalı Saatlerinde (Gece Vardiyası) Hızlı Teslimat</li>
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
