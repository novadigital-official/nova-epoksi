'use client';

import React from 'react';

const ITEMS = [
  {
    title: 'Yazılı sabit fiyat',
    desc: 'Keşif sonrası tüm kalemler sözleşmede yazılır, iş ortasında ek maliyet çıkmaz.',
  },
  {
    title: 'Solventsiz saf reçine',
    desc: 'Koku yapmayan, gıda ve kapalı alanlara uygun belgeli epoksi ve poliüretan kullanılır.',
  },
  {
    title: 'Elmas silim hazırlığı',
    desc: 'Beton gözenekleri açılmadan ve nem ölçülmeden uygulamaya geçilmez.',
  },
  {
    title: '5 yıl garanti',
    desc: 'Fabrika, otopark, mağaza ve garaj uygulamalarında faturalı işçilik garantisi.',
  },
];

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {ITEMS.map((item) => (
        <div key={item.title} className="space-y-1.5">
          <h4 className="text-base font-semibold text-zinc-950">{item.title}</h4>
          <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
