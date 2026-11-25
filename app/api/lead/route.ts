import { NextRequest, NextResponse } from 'next/server';
import { dispatchLeadNotification } from '../../../lib/leadMailer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, location, facility, squareMeters, condition, budgetRange } = body;
    await dispatchLeadNotification({
      site: 'antalyaepoksizemin.com.tr',
      subject: `🔥 [EPOKSİ KEŞİF LEAD] ${name || location || 'Maliyet Hesaplayıcı'} (${phone || 'Tel Yok'})`,
      fields: {
        'Kaynak': 'İnteraktif Zemin Maliyet Hesaplayıcı',
        'Yetkili': name || 'Belirtilmedi',
        'Telefon': phone || 'Belirtilmedi',
        'Konum': location || '-',
        'Tesis Tipi': facility || '-',
        'Alan': squareMeters ? `${squareMeters} m²` : '-',
        'Zemin Durumu': condition || '-',
        'Tahmini Bütçe': budgetRange || '-'
      }
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Sunucu hatası.' }, { status: 500 });
  }
}
