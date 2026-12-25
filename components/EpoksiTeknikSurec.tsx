'use client';

import React from 'react';

const STEPS = [
  {
    title: 'Yerinde keşif ve nem ölçümü',
    desc: 'Betonun nem oranını ve yüzey sağlamlığını yerinde ölçüyor, alana uygun kaplama kalınlığını belirliyoruz.',
  },
  {
    title: 'Elmas silim ile zemin hazırlığı',
    desc: 'Eski kir, yağ ve gevşek tabaka elmas makinelerle silinip vakumlanır. Kaplamanın kabarmaması bu adıma bağlıdır.',
  },
  {
    title: 'Astar ve çatlak tamiri',
    desc: 'Beton gözeneklerini kapatan astar sürülür; çatlaklar, derzler ve çukurlar epoksi tamir harcıyla düzeltilir.',
  },
  {
    title: 'Son kat uygulama ve teslim',
    desc: 'Seçilen renkte son kat uygulanır. 24 saat sonra yaya, 48 saat sonra araç ve forklift trafiğine açılır.',
  },
];

export default function EpoksiTeknikSurec() {
  return (
    <div id="hizmetler" className="w-full space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
            Uygulama nasıl yapılır?
          </h2>
          <p className="text-base text-zinc-600 leading-relaxed">
            Kalıcı bir zemin için sadece boya sürmek yetmez. Doğru elmas silim ve nem kontrolüyle yıllarca kalkmayan yüzeyler yapıyoruz.
          </p>
        </div>
        <div className="lg:col-span-7">
          <div className="rounded-2xl overflow-hidden bg-zinc-100 aspect-[16/9]">
            <img
              src="/images/real-process.jpg"
              alt="Elmas silim ve epoksi zemin uygulama süreci"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {STEPS.map((item) => (
          <div key={item.title} className="pt-5 border-t border-zinc-300 space-y-2">
            <h3 className="text-base font-semibold text-zinc-950">{item.title}</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
