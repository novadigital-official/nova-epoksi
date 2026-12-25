'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL 3-STEP LEAD WIZARD
// ═══════════════════════════════════════════════════════════

import React, { useState, useTransition } from 'react';
import { submitAntalyaLeadAction } from '../app/actions/antalyaLeadAction';

const SQUARE_METER_OPTIONS = [
  { label: '0 – 100 m²', sub: 'Garaj / Mağaza / Atölye' },
  { label: '100 – 300 m²', sub: 'Otopark / İş Yeri' },
  { label: '300 – 1.000 m²', sub: 'Fabrika Holü / Depo' },
  { label: '1.000+ m²', sub: 'Büyük Tesis / OSB' }
];

const SERVICE_TYPE_OPTIONS = [
  {
    name: 'Fabrika & OSB',
    price: '350 ₺/m²',
    spec: '3.0 mm',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    )
  },
  {
    name: 'Depo & Lojistik',
    price: '200 ₺/m²',
    spec: '0.5–2.0 mm',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    )
  },
  {
    name: 'Kapalı Otopark',
    price: '400 ₺/m²',
    spec: 'R11 Kaymaz',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.215-9.108 2.25 2.25 0 00-1.92-1.018H7.07a2.25 2.25 0 00-1.92 1.018 17.92 17.92 0 00-3.215 9.108c-.04.62.469 1.124 1.09 1.124H6" />
      </svg>
    )
  },
  {
    name: 'Ağır Forklift Zemin',
    price: '500 ₺/m²',
    spec: '4.0 mm',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    )
  },
  {
    name: 'Otel & Showroom',
    price: '350 ₺/m²',
    spec: 'Self-Level',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
      </svg>
    )
  },
  {
    name: 'Antistatik ESD',
    price: '700 ₺/m²',
    spec: 'ESD / PU',
    svg: (
      <svg className="w-4 h-4 stroke-current fill-none stroke-[1.75] shrink-0" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    )
  }
];

const ANTALYA_LOCATIONS = [
  'Döşemealtı OSB',
  'Muratpaşa',
  'Kepez / Sanayi',
  'Konyaaltı',
  'Aksu / Serik',
  'Alanya / Manavgat'
];

export default function LeadWizard({ defaultSource = 'GOOGLE_ADS' }: { defaultSource?: string }) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<string>(SERVICE_TYPE_OPTIONS[0].name);
  const [selectedSqM, setSelectedSqM] = useState<string>(SQUARE_METER_OPTIONS[1].label);
  const [selectedLocation, setSelectedLocation] = useState<string>(ANTALYA_LOCATIONS[0]);

  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [isPending, startTransition] = useTransition();

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedOption = SERVICE_TYPE_OPTIONS.find(s => s.name === selectedService) || SERVICE_TYPE_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name || !phone) {
      setErrorMsg('Lütfen ad soyad ve telefon numaranızı eksiksiz giriniz.');
      return;
    }

    const companyWaText = encodeURIComponent(
      `🔥 *YENİ EPOKSİ KEŞİF TALEBİ (ANTALYA)* 🔥\n\n` +
      `• *İsim:* ${name}\n` +
      `• *Telefon:* ${phone}\n` +
      `• *Mekan Tipi:* ${selectedService}\n` +
      `• *Alan:* ${selectedSqM} m²\n` +
      `• *Lokasyon:* Antalya / ${selectedLocation}\n` +
      `• *Kaynak:* ${defaultSource}\n\n` +
      `⚡ Ekibimiz 15 dakika içinde arama yapacaktır.`
    );
    const whatsappUrl = `https://wa.me/905070871789?text=${companyWaText}`;

    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    w.gtag?.('event', 'generate_lead', {
      conversion_type: 'whatsapp_lead_wizard',
      lead_category: 'Epoksi Keşif',
      service_type: selectedService,
      currency: 'TRY',
    });

    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);

    startTransition(async () => {
      await submitAntalyaLeadAction({
        name,
        phone,
        serviceType: selectedService,
        squareMeters: selectedSqM,
        location: selectedLocation,
        source: defaultSource as any
      });
    });
  };

  return (
    <div className="w-full bg-[#F5F4F0] border border-[#DDDAD0] rounded-2xl p-6 sm:p-8 shadow-xl text-[#121316] flex flex-col justify-between relative overflow-hidden">
      {/* Top Precision Accent Strip */}
      <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#121316] via-[#D97706] to-[#F59E0B]" />

      <div>
        {/* Header & Stepper */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#B45309] bg-white border border-[#DDDAD0] px-3 py-1 rounded-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
              <span>Ücretsiz Keşif Formu</span>
            </span>
            <span className="font-mono text-xs font-bold text-[#121316] bg-[#ECEAE3] px-2.5 py-1 rounded-md">
              0{currentStep} / 03
            </span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#121316] tracking-tight">
              Yerinde Zemin &amp; Fiyat Analizi
            </h3>
            <p className="text-xs sm:text-sm text-[#555861] font-normal mt-1 leading-relaxed">
              Mekan tipini ve tahmini metrajı seçin; aynı gün ücretsiz lazerli nem ölçümü planlayalım.
            </p>
          </div>

          {/* Architectural Step Indicator */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            {[
              { step: 1, label: '01 · Mekan' },
              { step: 2, label: '02 · Metraj' },
              { step: 3, label: '03 · İletişim' },
            ].map((item) => (
              <div key={item.step} className="space-y-1.5">
                <div
                  className={`h-1 rounded-full transition-all duration-300 ${
                    currentStep >= item.step ? 'bg-[#121316]' : 'bg-[#D6D2C7]'
                  }`}
                />
                <span
                  className={`block font-mono text-[10px] uppercase tracking-wider font-semibold ${
                    currentStep === item.step
                      ? 'text-[#B45309]'
                      : currentStep > item.step
                        ? 'text-[#121316]'
                        : 'text-[#848790]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {isSubmitted ? (
          <div className="py-10 text-center animate-fadeIn space-y-4 bg-white border border-[#DDDAD0] rounded-xl p-6">
            <div className="w-12 h-12 bg-[#121316] text-[#F59E0B] rounded-xl flex items-center justify-center mx-auto">
              <svg className="w-6 h-6 stroke-current fill-none stroke-2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h4 className="text-xl font-heading font-extrabold text-[#121316]">
              Keşif Talebiniz Alındı
            </h4>
            <p className="text-xs sm:text-sm text-[#555861] max-w-sm mx-auto leading-relaxed">
              Mühendis ekibimiz yerinde nem ölçümü ve yazılı şartname için verdiğiniz numaradan kısa sürede dönüş yapacaktır.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
              }}
              className="px-5 py-2.5 bg-[#121316] hover:bg-[#23262D] text-white font-semibold rounded-xl text-xs transition-all cursor-pointer"
            >
              Yeni Talep Oluştur
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* STEP 1: Tesis / Mekan Tipi */}
            {currentStep === 1 && (
              <div className="space-y-3.5 animate-fadeIn">
                <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B4E56]">
                  Uygulama Yapılacak Alan:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SERVICE_TYPE_OPTIONS.map((srv) => {
                    const active = selectedService === srv.name;
                    return (
                      <button
                        key={srv.name}
                        type="button"
                        onClick={() => setSelectedService(srv.name)}
                        className={`p-3.5 rounded-xl text-left transition-all border text-xs cursor-pointer flex flex-col justify-between min-h-[82px] ${
                          active
                            ? 'bg-[#121316] text-white border-[#121316] shadow-md'
                            : 'bg-white text-[#121316] border-[#DDDAD0] hover:border-[#121316]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className={active ? 'text-[#F59E0B]' : 'text-[#555861]'}>
                            {srv.svg}
                          </span>
                          <span className={`font-mono text-[9px] uppercase ${active ? 'text-white/60' : 'text-[#848790]'}`}>
                            {srv.spec}
                          </span>
                        </div>
                        <div className="mt-2">
                          <div className="font-bold leading-tight truncate">{srv.name}</div>
                          <span className={`text-[10px] font-mono block mt-0.5 ${active ? 'text-[#F59E0B] font-semibold' : 'text-[#71747D]'}`}>
                            {srv.price}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="w-full bg-[#121316] hover:bg-[#242730] text-white font-heading font-bold h-12 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-between px-5 cursor-pointer"
                  >
                    <span>Devam Et: Alan &amp; İlçe Seçimi</span>
                    <span className="text-[#F59E0B] font-mono">→</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Metrekare ve Konum */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-fadeIn">
                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B4E56] mb-2">
                    Tahmini Metrekare (m²):
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {SQUARE_METER_OPTIONS.map((sqm) => {
                      const active = selectedSqM === sqm.label;
                      return (
                        <button
                          key={sqm.label}
                          type="button"
                          onClick={() => setSelectedSqM(sqm.label)}
                          className={`p-3 rounded-xl text-left transition-all border text-xs cursor-pointer ${
                            active
                              ? 'bg-[#121316] text-white border-[#121316] shadow-sm'
                              : 'bg-white text-[#121316] border-[#DDDAD0] hover:border-[#121316]'
                          }`}
                        >
                          <div className={`font-mono font-bold ${active ? 'text-[#F59E0B]' : 'text-[#121316]'}`}>
                            {sqm.label}
                          </div>
                          <div className={`text-[10px] truncate mt-0.5 ${active ? 'text-white/70' : 'text-[#71747D]'}`}>
                            {sqm.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4B4E56] mb-2">
                    Antalya İlçe / Bölge:
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    className="w-full h-11 rounded-xl border border-[#DDDAD0] px-3.5 text-xs bg-white text-[#121316] font-semibold outline-none focus:border-[#121316] transition-all cursor-pointer"
                  >
                    {ANTALYA_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Selected Spec Summary */}
                <div className="bg-white border border-[#DDDAD0] p-3.5 rounded-xl flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#71747D] block">
                      Seçilen Sistem Başlangıç
                    </span>
                    <span className="text-xs font-bold text-[#121316]">{selectedOption.name}</span>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-[#121316] bg-[#F5F4F0] px-3 py-1.5 border border-[#DDDAD0] rounded-lg">
                    {selectedOption.price}
                  </span>
                </div>

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="w-1/3 bg-white hover:bg-[#ECEAE3] text-[#121316] border border-[#DDDAD0] font-semibold h-12 rounded-xl text-xs transition-all cursor-pointer"
                  >
                    ← Geri
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="w-2/3 bg-[#121316] hover:bg-[#242730] text-white font-heading font-bold h-12 rounded-xl text-xs uppercase tracking-wider transition-all flex items-center justify-between px-5 cursor-pointer"
                  >
                    <span>İletişim Bilgileri</span>
                    <span className="text-[#F59E0B] font-mono">→</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: İletişim & Gönder */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-fadeIn">
                <div className="bg-white border border-[#DDDAD0] rounded-xl px-3.5 py-2.5 flex items-center justify-between text-[11px] font-mono text-[#555861]">
                  <span>{selectedService}</span>
                  <span>·</span>
                  <span>{selectedSqM}</span>
                  <span>·</span>
                  <span className="text-[#121316] font-bold">{selectedLocation}</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#555861] mb-1">
                      Ad Soyad / Firma Yetkilisi *
                    </label>
                    <input
                      type="text"
                      placeholder="Örn: Ahmet Yılmaz"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-12 rounded-xl border border-[#DDDAD0] px-4 text-xs font-medium text-[#121316] bg-white placeholder:text-[#989BA3] outline-none focus:border-[#121316] transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-wider text-[#555861] mb-1">
                      Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      placeholder="05XX XXX XX XX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-12 rounded-xl border border-[#DDDAD0] px-4 text-xs font-mono font-medium text-[#121316] bg-white placeholder:text-[#989BA3] outline-none focus:border-[#121316] transition-all"
                      required
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-medium text-center">
                    {errorMsg}
                  </div>
                )}

                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="w-1/3 bg-white hover:bg-[#ECEAE3] text-[#121316] border border-[#DDDAD0] font-semibold h-12 rounded-xl text-xs transition-all cursor-pointer"
                  >
                    ← Geri
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-2/3 bg-[#F59E0B] hover:bg-[#D97706] text-[#121316] font-heading font-extrabold h-12 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
                  >
                    {isPending ? (
                      <span>Kaydediliyor...</span>
                    ) : (
                      <span>Keşif Randevusu Al ↗</span>
                    )}
                  </button>
                </div>
              </div>
            )}

          </form>
        )}
      </div>
    </div>
  );
}
