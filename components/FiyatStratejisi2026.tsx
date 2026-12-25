'use client';

import React from 'react';

const PRICE_LIST = [
  {
    title: 'Epoksi Boya (Tozuma Önleyici)',
    category: 'Depo, garaj ve hafif araç trafiği',
    thickness: '0.3 - 0.5 mm',
    price: '200 TL',
  },
  {
    title: 'Self-Leveling Epoksi',
    category: 'Fabrika, mağaza, klinik ve gıda alanları',
    thickness: '2.0 - 3.0 mm',
    price: '350 TL',
  },
  {
    title: 'Otopark Portakal Kabuğu',
    category: 'Site, AVM ve villa otoparkları',
    thickness: '1.5 - 2.5 mm',
    price: '400 TL',
  },
  {
    title: 'Ağır Hizmet Multilayer',
    category: 'Forklift yolları, sanayi ve üretim holleri',
    thickness: '3.0 - 5.0 mm',
    price: '500 TL',
  },
  {
    title: 'Poliüretan ve Antistatik ESD',
    category: 'Otel mutfağı, soğuk hava deposu ve laboratuvar',
    thickness: '2.0 - 4.0 mm',
    price: '700 TL',
  },
];

export default function FiyatStratejisi2026() {
  const handleScroll = () => {
    const el = document.getElementById('hesaplayici') || document.getElementById('kesif');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="fiyatlar" className="w-full space-y-10">
      <div className="max-w-xl space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
          Epoksi zemin m² fiyatları
        </h2>
        <p className="text-base text-zinc-600">
          Malzeme ve işçilik dahil KDV dahil tahmini başlangıç fiyatlarıdır. Kesin bedel ücretsiz keşif ve yazılı sözleşmeyle belirlenir.
        </p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 text-xs font-semibold text-zinc-500 bg-zinc-50/70">
                <th className="py-4 px-5">Kaplama türü</th>
                <th className="py-4 px-5 hidden md:table-cell">Kullanım alanı</th>
                <th className="py-4 px-5 hidden lg:table-cell">Kalınlık</th>
                <th className="py-4 px-5 text-right sm:text-left">Başlangıç (m²)</th>
                <th className="py-4 px-5 text-right hidden sm:table-cell"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200/80 text-sm">
              {PRICE_LIST.map((item) => (
                <tr key={item.title} className="hover:bg-zinc-50/60 transition-colors">
                  <td className="py-4 px-5">
                    <div className="font-semibold text-zinc-950">{item.title}</div>
                    <div className="text-xs text-zinc-500 md:hidden mt-0.5">{item.category}</div>
                  </td>
                  <td className="py-4 px-5 text-zinc-600 hidden md:table-cell">{item.category}</td>
                  <td className="py-4 px-5 text-zinc-600 hidden lg:table-cell">{item.thickness}</td>
                  <td className="py-4 px-5 font-semibold text-zinc-950 text-right sm:text-left whitespace-nowrap">
                    {item.price} <span className="text-xs font-normal text-zinc-500">KDV dahil</span>
                  </td>
                  <td className="py-4 px-5 text-right hidden sm:table-cell">
                    <button
                      type="button"
                      onClick={handleScroll}
                      className="text-sm font-semibold text-zinc-950 hover:text-amber-700 cursor-pointer transition-colors"
                    >
                      Hesapla
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
