'use client';

import React, { useState } from 'react';

const SQUARE_METER_OPTIONS = [
  { label: '0 - 100 m²', sub: 'Garaj, mağaza veya atölye' },
  { label: '100 - 300 m²', sub: 'Otopark veya iş yeri' },
  { label: '300 - 1.000 m²', sub: 'Fabrika veya depo' },
  { label: '1.000+ m²', sub: 'Büyük tesis veya OSB' },
];

const SERVICE_TYPE_OPTIONS = [
  { name: 'Fabrika ve OSB', price: '350 TL/m²' },
  { name: 'Depo ve Lojistik', price: '200 TL/m²' },
  { name: 'Kapalı Otopark', price: '400 TL/m²' },
  { name: 'Ağır Forklift Zemini', price: '500 TL/m²' },
  { name: 'Otel, Mağaza ve Garaj', price: '350 TL/m²' },
  { name: 'Poliüretan ve ESD', price: '700 TL/m²' },
];

const ANTALYA_LOCATIONS = [
  'Döşemealtı OSB',
  'Muratpaşa',
  'Kepez',
  'Konyaaltı',
  'Aksu / Serik',
  'Alanya / Manavgat',
];

export default function LeadWizard({ defaultSource: _defaultSource = 'GOOGLE_ADS' }: { defaultSource?: string }) {
  void _defaultSource;
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<string>(SERVICE_TYPE_OPTIONS[0].name);
  const [selectedSqM, setSelectedSqM] = useState<string>(SQUARE_METER_OPTIONS[1].label);
  const [selectedLocation, setSelectedLocation] = useState<string>(ANTALYA_LOCATIONS[0]);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [kvkkAccepted, setKvkkAccepted] = useState<boolean>(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedOption = SERVICE_TYPE_OPTIONS.find((s) => s.name === selectedService) || SERVICE_TYPE_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name || !phone) {
      setErrorMsg('Lütfen ad soyad ve telefon numaranızı girin.');
      return;
    }
    if (!kvkkAccepted) {
      setErrorMsg('Devam etmek için KVKK Aydınlatma Metni onay kutusunu işaretlemelisiniz.');
      return;
    }

    const companyWaText = encodeURIComponent(
      `Antalya Epoksi Keşif Talebi\nİsim: ${name}\nTelefon: ${phone}\nAlan tipi: ${selectedService}\nMetrekare: ${selectedSqM}\nBölge: Antalya / ${selectedLocation}`
    );
    const whatsappUrl = `https://wa.me/905070871789?text=${companyWaText}`;

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'generate_lead', {
      conversion_type: 'whatsapp_lead_wizard',
      lead_category: 'Epoksi Keşif',
      service_type: selectedService,
      currency: 'TRY',
    });

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmittedWaUrl(whatsappUrl);
  };

  return (
    <div className="w-full bg-zinc-50 border border-zinc-200 rounded-2xl p-6 sm:p-8 text-zinc-950">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-zinc-950 tracking-tight">Ücretsiz keşif isteyin</h2>
        <span className="text-xs font-medium text-zinc-500">Adım {currentStep} / 3</span>
      </div>

      <p className="text-sm text-zinc-600 mb-6">
        Alan türünü ve büyüklüğünü seçin, ücretsiz nem ölçümü ve fiyat teklifi için sizi arayalım.
      </p>

      {submittedWaUrl ? (
        <div className="py-8 text-center space-y-4 bg-white border border-zinc-200 rounded-xl p-6 animate-fadeIn">
          <h3 className="text-lg font-bold text-zinc-950">Talebiniz WhatsApp için hazır</h3>
          <p className="text-sm text-zinc-600">
            WhatsApp otomatik açılmadıysa aşağıdaki butonla tek tıkla gönderebilirsiniz.
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <a
              href={submittedWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-sm"
            >
              WhatsApp&apos;ta Gönder
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmittedWaUrl(null);
                setCurrentStep(1);
              }}
              className="px-5 py-2.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold rounded-lg text-sm cursor-pointer"
            >
              Yeni talep oluştur
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {currentStep === 1 && (
            <div className="space-y-3 animate-fadeIn">
              <label className="block text-sm font-semibold text-zinc-900">Uygulama yapılacak alan</label>
              <div className="grid grid-cols-2 gap-2.5">
                {SERVICE_TYPE_OPTIONS.map((srv) => {
                  const active = selectedService === srv.name;
                  return (
                    <button
                      key={srv.name}
                      type="button"
                      onClick={() => setSelectedService(srv.name)}
                      className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                        active
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-white text-zinc-900 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-snug">{srv.name}</div>
                      <div className={`text-xs mt-1 ${active ? 'text-zinc-300' : 'text-zinc-500'}`}>
                        {srv.price}'den
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="w-full mt-2 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold py-3.5 rounded-xl text-sm cursor-pointer transition-colors"
              >
                Devam et
              </button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="block text-sm font-semibold text-zinc-900 mb-2">Yaklaşık büyüklük</label>
                <div className="grid grid-cols-2 gap-2.5">
                  {SQUARE_METER_OPTIONS.map((opt) => {
                    const active = selectedSqM === opt.label;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setSelectedSqM(opt.label)}
                        className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-zinc-950 text-white border-zinc-950'
                            : 'bg-white text-zinc-900 border-zinc-200 hover:border-zinc-400'
                        }`}
                      >
                        <div className="text-sm font-semibold">{opt.label}</div>
                        <div className={`text-xs mt-0.5 ${active ? 'text-zinc-300' : 'text-zinc-500'}`}>
                          {opt.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-900 mb-2">Bölge</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {ANTALYA_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedLocation(loc)}
                      className={`py-2.5 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        selectedLocation === loc
                          ? 'bg-zinc-950 text-white border-zinc-950'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-3.5 rounded-xl border border-zinc-300 bg-white text-zinc-900 font-semibold text-sm cursor-pointer"
                >
                  Geri
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="flex-1 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold py-3.5 rounded-xl text-sm cursor-pointer transition-colors"
                >
                  Devam et
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="bg-white border border-zinc-200 rounded-xl p-3.5 text-xs text-zinc-600 space-y-1">
                <div className="font-semibold text-zinc-950">
                  {selectedService} ({selectedOption.price}'den)
                </div>
                <div>
                  {selectedSqM}, {selectedLocation}
                </div>
              </div>

              <input
                type="text"
                placeholder="Ad Soyad veya Firma Adı"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-12 rounded-xl bg-white border border-zinc-300 px-4 text-sm text-zinc-950 outline-none focus:border-zinc-950"
                required
              />
              <input
                type="tel"
                placeholder="Telefon numaranız"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-12 rounded-xl bg-white border border-zinc-300 px-4 text-sm text-zinc-950 outline-none focus:border-zinc-950"
                required
              />

              <label className="flex items-start gap-2.5 text-xs text-zinc-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={kvkkAccepted}
                  onChange={(e) => setKvkkAccepted(e.target.checked)}
                  className="mt-0.5 accent-zinc-950"
                  required
                />
                <span>
                  6698 sayılı KVKK kapsamında iletişim bilgilerimin yalnızca keşif ve fiyat teklifi amacıyla işlenmesini kabul ediyorum.
                </span>
              </label>

              {errorMsg && <p className="text-xs text-red-600">{errorMsg}</p>}

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-3.5 rounded-xl border border-zinc-300 bg-white text-zinc-900 font-semibold text-sm cursor-pointer"
                >
                  Geri
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold py-3.5 rounded-xl text-sm cursor-pointer transition-colors"
                >
                  WhatsApp&apos;tan Keşif İste
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
