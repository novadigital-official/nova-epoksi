'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL FAQ ACCORDION
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'm² Fiyatına Malzeme, Astar ve İşçilik Dahil midir?',
    a: 'Evet. Belirttiğimiz tüm birim fiyatlar anahtar teslimdir. Lazerli nem analizi, elmas silim ile zemin hazırlığı, epoksi astar, çukur ve derz tamiratları, ara katman ve son kat yüksek mukavemetli epoksi kaplama ile işçilik fiyata eksiksiz dahildir. Süreç içerisinde sürpriz ek maliyet çıkarılmaz.'
  },
  {
    q: 'Epoksi Zemin Kaç Günde Kurur ve Alan Ne Zaman Kullanılır?',
    a: 'Uygulama tamamlandıktan 24 saat sonra zemin yaya trafiğine açılır. 48 saat sonra ise araç, forklift ve ağır tonajlı yük trafiğine tam mukavemetle hazır hale gelir. İşletmenizin durmaması için vardiya dışı veya hafta sonu çalışma planlaması yapılabilir.'
  },
  {
    q: 'Yağlı, Çatlak veya Nemli Eski Beton Zeminlere Uygulama Yapılabilir mi?',
    a: 'Evet. Yağ emmiş beton yüzeyler endüstriyel çözücüler ve elmas frezeleme ile arındırılır. Zemindeki çatlaklar epoksi tamir harcıyla monolitik olarak kilitlenir. Nem oranı yüksek zeminlerde ise nem bariyerli özel astar uygulanarak kabarma riski engellenir.'
  },
  {
    q: 'Epoksi Kaplamanın Kullanım Ömrü ve Garantisi Ne Kadardır?',
    a: 'Mekanik ve kimyasal yüke göre projelendirilen multilayer ve self-leveling sistemlerimizin kullanım ömrü 10 ila 15 yıldır. Uygulamalarımıza çatlama, kabarma ve kalkmaya karşı resmi yazılı sözleşme garantisi veriyoruz.'
  },
  {
    q: 'Antalya OSB ve İlçelerinde Keşif ve Zemin Analizi Ücretli midir?',
    a: 'Hayır. Döşemealtı OSB, Kepez Sanayi, Muratpaşa, Konyaaltı, Aksu, Serik, Manavgat ve Alanya dahil tüm Antalya genelinde yerinde lazerli nem ölçümü, zemin sertlik testi ve metraj keşfi tamamen ücretsizdir.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-24">
        <div className="inline-flex items-center gap-2.5">
          <span className="h-px w-6 bg-[#D97706]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-bold text-[#D97706] uppercase tracking-[0.16em]">
            Sıkça Sorulanlar
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#121316] tracking-tight">
          Epoksi Zemin Hakkında Net Cevaplar
        </h2>
        <p className="text-xs sm:text-sm text-[#575A65] leading-relaxed">
          Fiyatlandırma, kuruma süresi, nem bariyeri ve garanti koşulları hakkında en sık sorulan sorular.
        </p>
      </div>

      <div className="lg:col-span-8 border-t border-[#CFCBC0]">
        {FAQ_ITEMS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="border-b border-[#CFCBC0]">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full py-5 text-left font-heading font-bold text-sm sm:text-[15px] text-[#121316] flex items-center justify-between gap-4 cursor-pointer hover:text-[#D97706] transition-colors"
              >
                <span>{faq.q}</span>
                <span
                  className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-sm shrink-0 transition-colors ${
                    isOpen ? 'bg-[#121316] text-[#F59E0B]' : 'bg-[#ECEAE3] text-[#121316]'
                  }`}
                >
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 pr-8 text-xs sm:text-sm text-[#454852] leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
