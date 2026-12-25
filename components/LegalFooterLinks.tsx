'use client';

import React, { useState } from 'react';

type ModalType = 'kvkk' | 'privacy' | 'legal' | null;

export default function LegalFooterLinks() {
  const [open, setOpen] = useState<ModalType>(null);

  return (
    <>
      <div className="flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => setOpen('legal')}
          className="hover:text-slate-200 transition-colors cursor-pointer underline-offset-2 hover:underline"
        >
          Yasal Statü &amp; Künye
        </button>
        <button
          type="button"
          onClick={() => setOpen('kvkk')}
          className="hover:text-slate-200 transition-colors cursor-pointer underline-offset-2 hover:underline"
        >
          KVKK Aydınlatma Metni
        </button>
        <button
          type="button"
          onClick={() => setOpen('privacy')}
          className="hover:text-slate-200 transition-colors cursor-pointer underline-offset-2 hover:underline"
        >
          Gizlilik &amp; Çerez Politikası
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setOpen(null)}
        >
          <div
            className="bg-white text-slate-800 rounded-3xl max-w-xl w-full max-h-[80vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-4 font-sans text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-heading font-extrabold text-base text-slate-900">
                {open === 'legal' && 'Yasal Statü & Platform Bilgilendirmesi'}
                {open === 'kvkk' && '6698 Sayılı KVKK Aydınlatma Metni'}
                {open === 'privacy' && 'Gizlilik & Çerez Politikası'}
              </h3>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="text-slate-400 hover:text-slate-900 font-bold text-lg px-2 cursor-pointer"
                aria-label="Kapat"
              >
                ✕
              </button>
            </div>

            {open === 'legal' && (
              <div className="space-y-3 text-xs leading-relaxed text-slate-600">
                <p>
                  <strong>Platform İşletmecisi:</strong> NOVA GLOBAL BİLİŞİM TURİZM ORGANİZASYON VE DANIŞMANLIK LİMİTED ŞİRKETİ<br />
                  <strong>MERSİS No:</strong> 0632159982000001 | <strong>Vergi Dairesi / No:</strong> Antalya Kurumlar V.D. 632 159 9820<br />
                  <strong>Adres:</strong> Kültür Mah. 3856 Sk. 1. Yeşil Yayla Apt. No:2 İç Kapı No:1, Kepez, Antalya | <strong>Tel:</strong> 0507 087 17 89
                </p>
                <p>
                  <strong>Hizmet Kapsamı:</strong> Bu web sitesi, Antalya ve Akdeniz bölgesindeki
                  endüstriyel tesis, fabrika, depo ve otopark yöneticileri için ön maliyet
                  simülasyonu ve yerinde keşif koordinasyonu sunan dijital bilgi ve teklif
                  yönlendirme platformudur. Fiziksel saha uygulamaları, kesin fiyatlandırma,
                  malzeme tedariki ve işçilik garantisi, keşif sonrası yazılı sözleşme imzalayan
                  yetkili uygulama çözüm ortakları tarafından yürütülür.
                </p>
                <p>
                  <strong>Fiyat Simülasyonu Notu:</strong> Sitede yer alan m² birim fiyatları ve
                  hesaplayıcı sonuçları piyasa ortalama referans aralıklarıdır; bağlayıcı nihai
                  teklif niteliği taşımaz.
                </p>
              </div>
            )}

            {open === 'kvkk' && (
              <div className="space-y-3 text-xs leading-relaxed text-slate-600">
                <p>
                  6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca; keşif ve teklif
                  formları aracılığıyla paylaştığınız ad-soyad, telefon numarası, tesis konumu ve
                  proje metraj bilgileri yalnızca talep ettiğiniz keşif randevusunun planlanması
                  ve yetkili uygulama çözüm ortağına iletilmesi amacıyla işlenmektedir.
                </p>
                <p>
                  Verileriniz, açık rızanız olmaksızın talep konunuz dışındaki üçüncü kişi veya
                  kuruluşlarla paylaşılmaz. KVKK m.11 kapsamındaki silme, düzeltme ve bilgi
                  taleplerinizi kurumsal iletişim hattımız üzerinden iletebilirsiniz.
                </p>
              </div>
            )}

            {open === 'privacy' && (
              <div className="space-y-3 text-xs leading-relaxed text-slate-600">
                <p>
                  Web sitemizde kullanıcı deneyimini ölçmek ve sayfa performansını iyileştirmek
                  amacıyla anonimleştirilmiş trafik analizi (Google Analytics 4) çerezleri
                  kullanılmaktadır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman
                  yönetebilirsiniz.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
