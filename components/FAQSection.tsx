'use client';

import React, { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'm² fiyatına malzeme, astar ve işçilik dahil mi?',
    a: 'Evet. Verdiğimiz fiyatlar malzeme, elmas silimle zemin hazırlığı, astar, çatlak tamiri, son kat kaplama ve işçilik dahil anahtar teslimdir.'
  },
  {
    q: 'Epoksi zemin kaç günde kurur ve kullanıma açılır?',
    a: 'Uygulamadan 24 saat sonra üzerinde yürüyebilirsiniz. 48 saat sonra araç, transpalet ve forklift trafiğine tam olarak hazır hale gelir.'
  },
  {
    q: 'Yağlı, çatlak veya nemli eski betona uygulama yapılır mı?',
    a: 'Evet. Yağlı yüzeyler elmas silimle temizlenir, çatlaklar epoksi harçla doldurulur. Nem yüksekse kabarmayı önleyen bariyer astar uygulanır.'
  },
  {
    q: 'Kullanım ömrü ve garanti süresi ne kadar?',
    a: 'Yük durumuna göre doğru kalınlıkta yapılan kaplamalar 10 ile 15 yıl kullanılır. Uygulamalarımıza 5 yıl yazılı işçilik garantisi veriyoruz.'
  },
  {
    q: 'Antalya ilçelerinde keşif ve nem ölçümü ücretli mi?',
    a: 'Hayır. Döşemealtı OSB, Kepez, Muratpaşa, Konyaaltı, Aksu, Serik, Manavgat ve Alanya genelinde keşif ve nem ölçümü ücretsizdir.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-4 space-y-2">
        <h2 className="text-3xl font-bold text-zinc-950 tracking-tight">Sık sorulan sorular</h2>
        <p className="text-base text-zinc-600">
          Fiyatlandırma, kuruma süresi ve garanti hakkında merak edilenler.
        </p>
      </div>

      <div className="lg:col-span-8 border-t border-zinc-200">
        {FAQ_ITEMS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={idx} className="border-b border-zinc-200">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full py-5 text-left font-semibold text-base text-zinc-950 flex items-center justify-between gap-4 cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-xl font-normal text-zinc-500 shrink-0">
                  {isOpen ? '−' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="pb-5 pr-8 text-sm text-zinc-600 leading-relaxed">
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
