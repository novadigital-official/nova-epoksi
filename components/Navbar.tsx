'use client';

// ═══════════════════════════════════════════════════════════
// NOVA EPOKSİ ANTALYA — 2026 ARCHITECTURAL CONCRETE STICKY NAVBAR
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 left-0 right-0 h-[72px] bg-[#F5F4F0]/92 backdrop-blur-xl border-b border-[#DDDAD0] z-50 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex items-center justify-between gap-4">

        {/* BRAND IDENTITY */}
        <a href="/" className="flex items-center gap-3 group select-none shrink-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#121316] p-1 border border-[#121316] shadow-sm group-hover:border-[#D97706] transition-colors shrink-0">
            <img
              src="/images/logo.png"
              alt="Nova Epoksi Logo"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="leading-none">
            <span className="font-heading font-extrabold text-[17px] text-[#121316] tracking-tight block">
              NOVA<span className="text-[#D97706]"> EPOKSİ</span>
            </span>
            <span className="font-mono text-[10px] text-[#666973] tracking-[0.14em] uppercase block mt-1">
              ANTALYA · ZEMİN SİSTEMLERİ
            </span>
          </div>
        </a>

        {/* DESKTOP NAV LINKS — CLEAN, ZERO OVERLAP */}
        <div className="hidden lg:flex items-center gap-7 text-[13px] font-semibold text-[#3C3F47]">
          <a href="/#isler" className="hover:text-[#121316] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D97706] hover:after:w-full after:transition-all">
            Projeler
          </a>
          <a href="/#sistemler" className="hover:text-[#121316] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D97706] hover:after:w-full after:transition-all">
            Sistemler
          </a>
          <a href="/#hesaplayici" className="hover:text-[#121316] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D97706] hover:after:w-full after:transition-all">
            Fiyat Hesapla
          </a>
          <a href="/#surec" className="hover:text-[#121316] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D97706] hover:after:w-full after:transition-all">
            Süreç
          </a>
          <a href="/#faq" className="hover:text-[#121316] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D97706] hover:after:w-full after:transition-all">
            SSS
          </a>
        </div>

        {/* DESKTOP CTA CLUSTER */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href="tel:05070871789"
            aria-label="Telefon ile ara 0507 087 17 89"
            className="bg-white hover:bg-[#ECEAE3] text-[#121316] text-xs font-mono font-semibold px-3.5 py-2.5 rounded-xl border border-[#D4D0C5] transition-colors flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
            <span>0507 087 17 89</span>
          </a>
          <a
            href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20fiyat%20teklifi%20ve%20ücretsiz%20keşif%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp'tan Ücretsiz Keşif Al"
            className="bg-[#121316] hover:bg-[#23262D] text-white font-heading font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 border border-[#121316]"
          >
            <span>Ücretsiz Keşif</span>
            <span className="text-[#F59E0B]">↗</span>
          </a>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label="Mobil Menüyü Aç/Kapat"
          className="lg:hidden p-2.5 rounded-xl border border-[#D4D0C5] bg-white text-[#121316] hover:border-[#121316] transition-colors focus:outline-none"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F5F4F0]/98 backdrop-blur-xl border-b border-[#DDDAD0] px-4 pt-3 pb-6 space-y-1.5 text-sm font-semibold text-[#121316] shadow-xl">
          <a href="/#isler" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2.5 px-3.5 rounded-xl hover:bg-white border border-transparent hover:border-[#DDDAD0]">
            <span>Projeler</span>
            <span className="font-mono text-[11px] text-[#71747D]">01</span>
          </a>
          <a href="/#sistemler" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2.5 px-3.5 rounded-xl hover:bg-white border border-transparent hover:border-[#DDDAD0]">
            <span>Sistemler &amp; Fiyatlar</span>
            <span className="font-mono text-[11px] text-[#71747D]">02</span>
          </a>
          <a href="/#hesaplayici" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2.5 px-3.5 rounded-xl hover:bg-white border border-transparent hover:border-[#DDDAD0]">
            <span>Fiyat Hesapla</span>
            <span className="font-mono text-[11px] text-[#71747D]">03</span>
          </a>
          <a href="/#surec" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2.5 px-3.5 rounded-xl hover:bg-white border border-transparent hover:border-[#DDDAD0]">
            <span>Uygulama Süreci</span>
            <span className="font-mono text-[11px] text-[#71747D]">04</span>
          </a>
          <a href="/#faq" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2.5 px-3.5 rounded-xl hover:bg-white border border-transparent hover:border-[#DDDAD0]">
            <span>Sıkça Sorulan Sorular</span>
            <span className="font-mono text-[11px] text-[#71747D]">05</span>
          </a>

          <div className="pt-3 grid grid-cols-2 gap-2.5 border-t border-[#DDDAD0]">
            <a
              href="tel:05070871789"
              className="bg-white text-[#121316] font-semibold py-3 px-3 rounded-xl text-center border border-[#D4D0C5] font-mono text-xs"
            >
              0507 087 17 89
            </a>
            <a
              href="https://wa.me/905070871789?text=Merhaba,%20Antalya%20epoksi%20fiyat%20teklifi%20ve%20keşif%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#121316] text-[#F59E0B] font-bold py-3 px-3 rounded-xl text-center text-xs"
            >
              WhatsApp Keşif ↗
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
