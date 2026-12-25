'use client';

import React, { useState } from 'react';

const FACILITY_TYPES = [
  { id: 'fabrika', name: 'Fabrika ve OSB', basePrice: 350 },
  { id: 'depo', name: 'Depo ve Lojistik', basePrice: 200 },
  { id: 'otopark', name: 'Otopark ve Garaj', basePrice: 400 },
  { id: 'otel', name: 'Otel ve Mutfak', basePrice: 350 },
  { id: 'magaza', name: 'Mağaza ve Ofis', basePrice: 350 },
  { id: 'esd', name: 'Poliüretan ve ESD', basePrice: 700 },
];

const TONNAGE_LOADS = [
  {
    id: 'hafif',
    name: 'Yaya ve binek araç',
    thickness: '1.5 - 2.0 mm',
    recipe: 'Elmas silim, epoksi astar ve portakal kabuğu veya self-leveling son kat.',
    multiplier: 1.0,
  },
  {
    id: 'orta',
    name: 'Forklift (1 - 3.5 ton)',
    thickness: '2.5 - 3.0 mm',
    recipe: 'Elmas silim, nem bariyer astar, kuvars dolgulu ara kat ve ağır hizmet son kat.',
    multiplier: 1.18,
  },
  {
    id: 'agir',
    name: 'Ağır sanayi ve tır (4+ ton)',
    thickness: '4.0 - 6.0 mm',
    recipe: 'Freze hazırlık, çift kat astar ve yüksek mukavemetli epoksi mortar sistemi.',
    multiplier: 1.42,
  },
];

const FLOOR_CONDITIONS = [
  { id: 'iyi', name: 'Düzgün beton', multiplier: 1.0 },
  { id: 'orta', name: 'Kılcal çatlaklı', multiplier: 1.15 },
  { id: 'bozuk', name: 'Yıpranmış ve çukurlu', multiplier: 1.35 },
];

export default function TeklifHesaplayici() {
  const [selectedFacility, setSelectedFacility] = useState(FACILITY_TYPES[0]);
  const [selectedTonnage, setSelectedTonnage] = useState(TONNAGE_LOADS[1]);
  const [selectedCondition, setSelectedCondition] = useState(FLOOR_CONDITIONS[0]);
  const [squareMeters, setSquareMeters] = useState<number>(500);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [location, setLocation] = useState<string>('Antalya');
  const [kvkkAccepted, setKvkkAccepted] = useState<boolean>(false);

  const volumeDiscount = squareMeters >= 2000 ? 0.88 : squareMeters >= 1000 ? 0.93 : 1.0;
  const baseBudget =
    squareMeters *
    selectedFacility.basePrice *
    selectedTonnage.multiplier *
    selectedCondition.multiplier *
    volumeDiscount;
  const minBudget = Math.floor(baseBudget * 0.95);
  const maxBudget = Math.floor(baseBudget * 1.08);
  const unitEst = Math.round(minBudget / squareMeters);

  const formatTL = (val: number) => new Intl.NumberFormat('tr-TR').format(val);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!kvkkAccepted) return;
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'generate_lead', {
      conversion_type: 'whatsapp_calculator',
      lead_category: 'Epoksi Hesaplayıcı',
      facility_type: selectedFacility.name,
      value: minBudget,
      currency: 'TRY',
    });
    const waText = encodeURIComponent(
      `Antalya Epoksi Fiyat ve Keşif Talebi\n` +
        `Yetkili: ${name || 'Belirtilmedi'}\n` +
        `Telefon: ${phone || 'Belirtilmedi'}\n` +
        `Bölge: ${location}\n` +
        `Alan: ${selectedFacility.name} (${squareMeters} m²)\n` +
        `Yük: ${selectedTonnage.name} (${selectedTonnage.thickness})\n` +
        `Zemin: ${selectedCondition.name}\n` +
        `Tahmini bütçe: ${formatTL(minBudget)} TL - ${formatTL(maxBudget)} TL`
    );
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        location,
        facility: `${selectedFacility.name} | ${selectedTonnage.name}`,
        squareMeters,
        condition: `${selectedCondition.name} (${selectedTonnage.thickness})`,
        budgetRange: `${formatTL(minBudget)} TL - ${formatTL(maxBudget)} TL`,
      }),
    }).catch(() => {});
    window.location.href = `https://wa.me/905070871789?text=${waText}`;
  };

  return (
    <div className="w-full space-y-10">
      <div className="max-w-xl space-y-2">
        <h2 className="text-3xl sm:text-4xl font-bold text-zinc-950 tracking-tight">
          Yaklaşık maliyeti hesaplayın
        </h2>
        <p className="text-base text-zinc-600">
          Alan türünü, araç yükünü ve metrekareyi seçerek tahmini bütçe aralığını görebilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-zinc-900 mb-2.5">Alan türü</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FACILITY_TYPES.map((fac) => (
                <button
                  key={fac.id}
                  type="button"
                  onClick={() => setSelectedFacility(fac)}
                  className={`p-3 rounded-xl text-left border text-sm transition-colors cursor-pointer ${
                    selectedFacility.id === fac.id
                      ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 font-medium'
                  }`}
                >
                  {fac.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-900 mb-2.5">Kullanım yoğunluğu</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TONNAGE_LOADS.map((ton) => (
                <button
                  key={ton.id}
                  type="button"
                  onClick={() => setSelectedTonnage(ton)}
                  className={`p-3 rounded-xl text-left border text-sm transition-colors cursor-pointer ${
                    selectedTonnage.id === ton.id
                      ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 font-medium'
                  }`}
                >
                  <div>{ton.name}</div>
                  <div className={`text-xs mt-0.5 ${selectedTonnage.id === ton.id ? 'text-zinc-300' : 'text-zinc-500'}`}>
                    {ton.thickness}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-zinc-900 mb-2.5">Mevcut beton durumu</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FLOOR_CONDITIONS.map((cond) => (
                <button
                  key={cond.id}
                  type="button"
                  onClick={() => setSelectedCondition(cond)}
                  className={`p-3 rounded-xl text-left border text-sm transition-colors cursor-pointer ${
                    selectedCondition.id === cond.id
                      ? 'bg-zinc-950 text-white border-zinc-950 font-semibold'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400 font-medium'
                  }`}
                >
                  {cond.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-zinc-900">Uygulama alanı</label>
              <span className="text-sm font-bold text-zinc-950">{squareMeters} m²</span>
            </div>
            <input
              type="range"
              min="50"
              max="5000"
              step="50"
              value={squareMeters}
              onChange={(e) => setSquareMeters(Number(e.target.value))}
              aria-label="Metrekare seçici"
              className="w-full accent-zinc-950 cursor-pointer h-2 bg-zinc-200 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-xs text-zinc-500 mt-1.5">
              <span>50 m²</span>
              <span>1.000 m²</span>
              <span>2.500 m²</span>
              <span>5.000 m²</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-zinc-950 text-white p-7 sm:p-8 rounded-2xl space-y-5">
          <div>
            <p className="text-sm text-zinc-400 mb-1">Tahmini bütçe aralığı</p>
            <div className="text-2xl sm:text-3xl font-bold tracking-tight">
              {formatTL(minBudget)} - {formatTL(maxBudget)} TL
            </div>
            <p className="text-xs text-zinc-400 mt-1.5">
              Ortalama {unitEst} TL/m² KDV dahil tahmini aralık ({selectedTonnage.thickness}). Kesin fiyat keşifte belirlenir.
            </p>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed pt-3 border-t border-zinc-800">
            {selectedTonnage.recipe}
          </p>

          <form onSubmit={handleSubmit} className="space-y-3 pt-2">
            <input
              type="text"
              placeholder="Ad Soyad veya Firma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-11 rounded-xl bg-zinc-900 border border-zinc-700 px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
              required
            />
            <input
              type="tel"
              placeholder="Telefon numarası"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-11 rounded-xl bg-zinc-900 border border-zinc-700 px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
              required
            />
            <input
              type="text"
              placeholder="İlçe veya bölge"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full h-11 rounded-xl bg-zinc-900 border border-zinc-700 px-3.5 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-white"
            />
            <label className="flex items-start gap-2.5 text-xs text-zinc-300 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={kvkkAccepted}
                onChange={(e) => setKvkkAccepted(e.target.checked)}
                className="mt-0.5 accent-amber-500"
                required
              />
              <span>
                6698 sayılı KVKK kapsamında bilgilerimin yalnızca keşif ve fiyat teklifi için işlenmesini onaylıyorum.
              </span>
            </label>
            <button
              type="submit"
              className="w-full bg-white hover:bg-zinc-200 text-zinc-950 font-semibold h-12 rounded-xl text-sm transition-colors cursor-pointer"
            >
              WhatsApp'tan Keşif İste
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
