import Navbar from '../components/Navbar';
import LeadWizard from '../components/LeadWizard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import TrustBadges from '../components/TrustBadges';
import TeklifHesaplayici from '../components/TeklifHesaplayici';
import EpoksiTeknikSurec from '../components/EpoksiTeknikSurec';
import BitirdigimizIsler from '../components/BitirdigimizIsler';
import FiyatStratejisi2026 from '../components/FiyatStratejisi2026';
import FAQSection from '../components/FAQSection';
import LegalFooterLinks from '../components/LegalFooterLinks';

export default function AntalyaEpoksiMasterSalesPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950 font-sans relative overflow-x-hidden w-full max-w-full">
      <Navbar />

      {/* HERO: CLEAN ARCHITECTURAL SPLIT */}
      <section id="kesif" className="pt-14 sm:pt-20 pb-16 sm:pb-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6 pt-2">
              <p className="text-sm font-semibold text-amber-700">
                Antalya OSB, otopark, mağaza ve garaj zeminleri
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-zinc-950 leading-[1.08] tracking-[-0.035em]">
                Antalya'da fabrika, otopark ve iş yeri epoksi zemin kaplama.
              </h1>

              <p className="text-zinc-600 text-base sm:text-lg leading-relaxed max-w-xl">
                Uygulama öncesi beton nemini ölçüyor, elmas silimle zemini hazırlıyor ve uzun ömürlü, kolay temizlenen zeminler teslim ediyoruz. 200 TL/m²'den başlayan KDV dahil tahmini başlangıç fiyatları.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20için%20ücretsiz%20keşif%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-zinc-950 hover:bg-zinc-800 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
                >
                  WhatsApp'tan Keşif İste
                </a>
                <a
                  href="tel:+905070871789"
                  className="bg-white hover:bg-zinc-50 text-zinc-950 border border-zinc-300 font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
                >
                  0507 087 17 89
                </a>
              </div>

              <div className="pt-4">
                <div className="rounded-2xl overflow-hidden bg-zinc-100 aspect-[16/9]">
                  <img
                    src="/images/real-factory.jpg"
                    alt="Antalya OSB fabrika epoksi zemin uygulaması"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <LeadWizard defaultSource="GOOGLE_ADS" />
            </div>
          </div>

          {/* QUIET 4-FACT ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 mt-14 border-t border-zinc-200/80">
            <div>
              <strong className="block text-base font-semibold text-zinc-950 mb-1">2 ile 4 günde teslim</strong>
              <p className="text-sm text-zinc-600">İşletmenizi aksatmadan planlı uygulama ve hızlı kuruma.</p>
            </div>
            <div>
              <strong className="block text-base font-semibold text-zinc-950 mb-1">Lazerli nem ölçümü</strong>
              <p className="text-sm text-zinc-600">Nemli betona uygun bariyer astarla kabarma riski önlenir.</p>
            </div>
            <div>
              <strong className="block text-base font-semibold text-zinc-950 mb-1">Kaymaz ve hijyenik</strong>
              <p className="text-sm text-zinc-600">Otopark rampası, mutfak ve ıslak alanlara uygun yüzeyler.</p>
            </div>
            <div>
              <strong className="block text-base font-semibold text-zinc-950 mb-1">Yazılı işçilik garantisi</strong>
              <p className="text-sm text-zinc-600">Keşif sonrası sözleşme kapsamına göre 2 ile 5 yıl arası faturalı garanti.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETED PROJECTS */}
      <section id="isler" className="py-20 sm:py-24 bg-zinc-50 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <BitirdigimizIsler />
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="py-20 sm:py-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <BeforeAfterSlider />
        </div>
      </section>

      {/* PRICE TABLE */}
      <section id="sistemler" className="py-20 sm:py-24 bg-zinc-50 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <FiyatStratejisi2026 />
        </div>
      </section>

      {/* PROCESS */}
      <section id="surec" className="py-20 sm:py-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <EpoksiTeknikSurec />
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="hesaplayici" className="py-20 sm:py-24 bg-zinc-50 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <TeklifHesaplayici />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 sm:py-24 bg-white border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <FAQSection />
        </div>
      </section>

      {/* STANDARDS */}
      <section className="py-16 bg-zinc-50 border-b border-zinc-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <TrustBadges />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 py-14 text-sm w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-8">
            <div>
              <div className="font-bold text-base text-white mb-1">Nova Epoksi Antalya</div>
              <p className="text-zinc-400 text-sm">Fabrika, otopark, mağaza ve garaj epoksi zemin uygulamaları</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+905070871789"
                className="bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 font-semibold px-4 py-2.5 rounded-lg text-sm transition-colors"
              >
                0507 087 17 89
              </a>
              <a
                href="https://wa.me/905070871789"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white hover:bg-zinc-200 text-zinc-950 font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-zinc-300 text-xs">
            <a href="/antalya-epoksi-zemin-kaplama" className="hover:text-white transition-colors">Antalya Epoksi Zemin</a>
            <a href="/fabrika-epoksi-kaplama" className="hover:text-white transition-colors">Fabrika Epoksi Kaplama</a>
            <a href="/dosemealti-epoksi" className="hover:text-white transition-colors">Döşemealtı OSB Epoksi</a>
            <a href="/kepez-epoksi-zemin" className="hover:text-white transition-colors">Kepez Sanayi Epoksi</a>
            <a href="/konyaalti-epoksi-zemin" className="hover:text-white transition-colors">Konyaaltı Otopark Epoksi</a>
            <a href="/muratpasa-epoksi-zemin" className="hover:text-white transition-colors">Muratpaşa &amp; Lara Epoksi</a>
            <a href="/antalya-fabrika-epoksi-teklif" className="hover:text-white transition-colors">Fabrika Zemin Teklif</a>
            <a href="/antalya-beton-silim" className="hover:text-white transition-colors">Antalya Beton Silim</a>
            <a href="/antalya-poliuretan-zemin" className="hover:text-white transition-colors">Poliüretan Zemin</a>
            <a href="/antalya-otopark-zemini" className="hover:text-white transition-colors">Otopark Zemin Kaplama</a>
            <a href="/otel-epoksi-zemin" className="hover:text-white transition-colors">Otel ve Mutfak Epoksi</a>
            <a href="/garaj-epoksi-kaplama" className="hover:text-white transition-colors">Garaj Epoksi</a>
            <a href="/self-leveling-epoksi" className="hover:text-white transition-colors">Self Leveling Epoksi</a>
            <a href="/blog" className="hover:text-white transition-colors">Rehber ve Fiyatlar</a>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-zinc-500 gap-3 pt-4 border-t border-zinc-800/80">
            <span>© 2026 Nova Epoksi Antalya. NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ | MERSİS: 0632159982000001 | Antalya Kurumlar V.D. 632 159 9820</span>
            <LegalFooterLinks />
          </div>
        </div>
      </footer>
    </main>
  );
}
