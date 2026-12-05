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
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-amber-500 selection:text-slate-950 relative overflow-x-hidden w-full max-w-full">
      
      {/* 1. KURUMSAL ÜST BİLGİLENDİRME BARI */}
      <div className="bg-[#0B1120] text-slate-300 py-2 px-4 text-xs font-mono border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">ANTALYA GENELİ:</span>
            <span>Organize Sanayi, Fabrika ve Ticari Tesisler İçin Zemin Mühendisliği</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-slate-400">
            <span>EN 1504-2 &amp; DIN 51130 Standartlı Sistemler</span>
            <span>•</span>
            <span>Sözleşmeli Keşif Koordinasyonu</span>
            <span>•</span>
            <span className="text-slate-200 font-semibold">0507 087 17 89</span>
          </div>
        </div>
      </div>

      {/* 2. INDUSTRIAL NAVBAR */}
      <Navbar />

      {/* 3. HERO SECTION — PRESTİJLİ & KURUMSAL B2B GİRİŞ ALANI */}
      <section id="kesif" className="pt-20 sm:pt-24 pb-12 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            
            {/* AUTHORITY TAG */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Antalya Endüstriyel Zemin Sistemleri</span>
            </div>
            
            {/* MASSIVE IMPACTFUL H1 HEADLINE */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-slate-900 leading-[1.12] tracking-tight">
              Fabrika, Depo ve Tesisler İçin <span className="text-amber-600">Yüksek Mukavemetli</span> Epoksi Zemin Çözümleri
            </h1>
            
            {/* SUBTITLE */}
            <p className="text-slate-600 text-sm sm:text-base md:text-lg font-normal leading-relaxed max-w-2xl">
              Antalya OSB ve ticari işletmeler için lazerli nem analizi, elmas silim zemin hazırlığı ve ağır forklift dayanımlı çok katmanlı epoksi uygulamaları. <strong className="text-slate-900 font-semibold">200 TL/m²'den başlayan sözleşmeli fiyatlar.</strong>
            </p>

            {/* 4 SPECIFICATION CARDS (2x2 GRID) */}
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-slate-800">
              <div className="flex items-center gap-2.5 bg-white border border-slate-200/90 p-3.5 rounded-2xl shadow-2xs">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="truncate">Lazerli Nem Analizi</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200/90 p-3.5 rounded-2xl shadow-2xs">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="truncate">Yüksek Mekanik Dayanım</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200/90 p-3.5 rounded-2xl shadow-2xs">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="truncate">Forklift & Asit Direnci</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200/90 p-3.5 rounded-2xl shadow-2xs">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span className="truncate">Sabit Fiyat Sözleşmesi</span>
              </div>
            </div>

            {/* HERO CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20zemin%20şartnamesi%20ve%20ücretsiz%20keşif%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-bold px-7 py-3.5 min-h-[50px] rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-all hover:scale-102 active:scale-98"
              >
                <span>Ücretsiz Keşif Randevusu Al</span>
              </a>
              <a
                href="tel:05070871789"
                className="bg-slate-900 hover:bg-slate-800 text-white font-heading font-semibold px-6 py-3.5 min-h-[50px] rounded-2xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <span>0507 087 17 89</span>
              </a>
            </div>

          </div>

          {/* RIGHT: MODERN 3-STEP LEAD WIZARD */}
          <div className="lg:col-span-5">
            <LeadWizard defaultSource="GOOGLE_ADS" />
          </div>

        </div>
      </section>

      {/* 4. 3-KOLONLU ENDÜSTRİYEL MÜHENDİSLİK KRİTERLERİ BLOĞU */}
      <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              EN 1504-2
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              Endüstriyel Reçine Standardı
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1">
              Beton koruma ve yüksek yapışma aderansı şartnamesi
            </div>
          </div>

          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              &lt; %4 <span className="text-base font-medium text-slate-400">Nem</span>
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              Lazerli Zemin Kabul Kriteri
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1">
              Üstü ölçümlerde negatif su bariyerli epoksi astar zorunluluğu
            </div>
          </div>

          <div className="metric-dash-card">
            <div className="font-mono text-2xl sm:text-3xl font-extrabold text-slate-900 mb-1">
              R10 – R12
            </div>
            <div className="text-xs font-heading font-bold text-slate-900 uppercase tracking-wider">
              DIN 51130 Kaymazlık Sınıfı
            </div>
            <div className="text-xs text-slate-500 font-normal mt-1">
              Otopark rampaları ve ıslak üretim holleri için iş güvenliği uyumu
            </div>
          </div>
        </div>
      </section>

      {/* 5. TAMAMLANAN SAHA PROJELERİ & REFERANSLAR */}
      <section id="isler" className="py-12 sm:py-16 bg-white border-y border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BitirdigimizIsler />
        </div>
      </section>

      {/* 6. ÖNCE / SONRA CANLI DÖNÜŞÜM SÜRGÜSÜ */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BeforeAfterSlider />
      </section>

      {/* 7. 2026 ANTALYA ENDÜSTRİYEL SPEC VE FİYAT MATRİSİ */}
      <section id="fiyatlar" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <FiyatStratejisi2026 />
      </section>

      {/* 8. BİZ VS STANDART USTALAR (GÜVEN VE KARŞILAŞTIRMA MATRİSİ) */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <div className="text-center max-w-3xl mx-auto space-y-2 mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-slate-100 text-slate-700 uppercase tracking-wider">
            <span>Mühendislik Standartları</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
            Neden Nova Epoksi? (Kalite & Güvence)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto font-normal">
            Geleneksel taşeronların aksine yazılı sözleşme garantisi, lazerli nem ölçümü ve standart şartname sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          <div className="bg-white border-2 border-slate-900 p-6 sm:p-7 rounded-3xl shadow-2xs space-y-4">
            <div className="flex items-center gap-2 text-slate-900 font-heading font-bold text-sm sm:text-base uppercase">
              <svg className="w-5 h-5 stroke-current text-amber-600 fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              <span>NOVA EPOKSİ SİSTEMLERİ</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm font-medium text-slate-700">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Lazerli nem ölçümü ve elmas silim ile zemin hazırlığı (Yüksek aderans ve nem bariyeri koruması)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Keşif sonrası yazılı sabit fiyat sözleşmesi (Yetkili uygulayıcı partner güvencesi)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Üretici teknik föylü (TDS) solventsiz saf epoksi ve poliüretan reçineler</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-amber-600 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                <span>Uygulama sonrası yazılı şartname uygunluk ve işçilik garantisi</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-6 sm:p-7 rounded-3xl text-slate-500 space-y-4">
            <div className="flex items-center gap-2 text-slate-600 font-heading font-semibold text-sm sm:text-base uppercase">
              <svg className="w-5 h-5 stroke-current text-slate-400 fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              <span>Standart Serbest Ustalar</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm font-normal text-slate-500">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-slate-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Nem ölçümü yapmadan uygulama (1 yıl içinde kabarma ve çatlama)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-slate-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>İş ortasında "astar yetmedi, metrekare fazla çıktı" ek masrafları</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-slate-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>Tinerle inceltilmiş ucuz boya benzeri kimyasal kullanımı</span>
              </li>
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 stroke-current text-slate-400 fill-none stroke-2 shrink-0 mt-0.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>İş bitince telefonlara çıkmama, garantisiz teslimat</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 9. TEKNİK UYGULAMA SÜRECİ */}
      <section id="hizmetler" className="py-12 sm:py-16 bg-white border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EpoksiTeknikSurec />
        </div>
      </section>

      {/* 10. İNTERAKTİF HESAPLAMA MOTORU */}
      <section id="hesaplayici" className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <TeklifHesaplayici />
      </section>

      {/* 11. SEKTÖREL TEKNİK UYGULAMA ŞARTNAMELERİ */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-heading font-semibold bg-slate-100 text-slate-700 uppercase tracking-wider">
              <span>Tesis Bazlı Teknik Şartnameler</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-slate-900 tracking-tight">
              Antalya Sahasında En Sık Uygulanan 3 Mühendislik Reçetesi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
            <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-xs">3.0 – 4.0 mm MULTILAYER</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Döşemealtı OSB &amp; Ağır Forklift Holleri
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Elmas silim hazırlığı + epoksi nem bariyer astar + silis/kuvars kum dolgulu ara kat + yüksek aşınma dayanımlı tekstürlü son kat. 3–5 ton forklift trafiğine uygun projelendirme.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-xs">DIN 51130 R10 – R12 KAYMAZ</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Site, AVM &amp; Rezidans Kapalı Otoparkları
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Tozumayı önleyen portakal kabuğu tekstürlü epoksi, kaymaz rampa kuvars serpmesi, gün ışığı gören rampalarda UV dayanımlı alifatik poliüretan son kat ve trafik çizgileri.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-6 rounded-3xl space-y-3">
              <div className="text-amber-700 font-mono font-bold text-xs">4.0 – 6.0 mm HACCP POLİÜRETAN</div>
              <h3 className="font-heading font-extrabold text-sm text-slate-900">
                Otel Mutfakları, Soğuk Hava &amp; Gıda Tesisleri
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                -25°C soğuk odalardan +100°C basınçlı sıcak su yıkamasına kadar termal şoka dayanıklı, derzsiz antibakteriyel poliüretan beton sistemleri.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. SIKÇA SORULAN SORULAR (FAQ) */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <FAQSection />
      </section>

      {/* 13. SERTİFİKA VE GÜVEN ROZETLERİ */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200/90">
        <TrustBadges />
      </section>


      {/* 15. FOOTER */}
      <footer className="bg-[#0B1120] text-slate-400 py-10 sm:py-12 text-xs border-t border-slate-800 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <div className="font-heading font-extrabold text-base sm:text-lg text-white mb-1">
                ANTALYA NOVA EPOKSİ ZEMİN SİSTEMLERİ
              </div>
              <p className="text-slate-400 text-xs font-normal">
                Antalya OSB, Fabrika, Depo ve Otopark Zemin Mühendisliği — Tel: 0507 087 17 89
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href="https://wa.me/905070871789"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-heading font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-sm"
              >
                Mühendis Danışma Hattı
              </a>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2.5 font-semibold text-slate-300 text-xs">
            <a href="/antalya-epoksi-zemin-kaplama" className="hover:text-amber-400 transition-colors">Antalya Epoksi Zemin</a>
            <a href="/fabrika-epoksi-kaplama" className="hover:text-amber-400 transition-colors">Fabrika Epoksi Kaplama</a>
            <a href="/dosemealti-epoksi" className="hover:text-amber-400 transition-colors">Döşemealtı OSB Epoksi</a>
            <a href="/kepez-epoksi-zemin" className="hover:text-amber-400 transition-colors">Kepez Sanayi Epoksi</a>
            <a href="/konyaalti-epoksi-zemin" className="hover:text-amber-400 transition-colors">Konyaaltı Otopark & Villa Epoksi</a>
            <a href="/muratpasa-epoksi-zemin" className="hover:text-amber-400 transition-colors">Muratpaşa & Lara Hijyenik Epoksi</a>
            <a href="/antalya-fabrika-epoksi-teklif" className="hover:text-amber-400 transition-colors">Fabrika Zemin Şartnamesi</a>
            <a href="/antalya-beton-silim" className="hover:text-amber-400 transition-colors">Antalya Beton Silim</a>
            <a href="/antalya-poliuretan-zemin" className="hover:text-amber-400 transition-colors">Poliüretan Zemin</a>
            <a href="/antalya-otopark-zemini" className="hover:text-amber-400 transition-colors">Otopark Zemin Kaplama</a>
            <a href="/otel-epoksi-zemin" className="hover:text-amber-400 transition-colors">Otel & Mutfak Epoksi</a>
            <a href="/garaj-epoksi-kaplama" className="hover:text-amber-400 transition-colors">Villa Garaj Epoksi</a>
            <a href="/self-leveling-epoksi" className="hover:text-amber-400 transition-colors">Self Leveling Epoksi</a>
            <a href="/blog" className="hover:text-amber-400 transition-colors">Teknik Rehber & m² Fiyatları</a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-mono gap-3 pt-4 border-t border-slate-900">
            <span>© 2026 Nova Epoksi — Endüstriyel Zemin Keşif &amp; Şartname Koordinasyon Platformu</span>
            <LegalFooterLinks />
          </div>
        </div>
      </footer>
    </main>
  );
}
