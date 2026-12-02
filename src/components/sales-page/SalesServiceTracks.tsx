'use client';

import React, { useEffect, useState } from 'react';
import {
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Clock,
  MessageCircle,
  Layers,
  TrendingUp,
} from 'lucide-react';
import { trackContactEvent, trackSalesPageEvent } from '@/lib/analytics';

const LINE_URL = 'https://lin.ee/h4oaM2D';

export default function SalesServiceTracks() {
  const [selectedTrack, setSelectedTrack] = useState<'new' | 'redesign'>('new');

  useEffect(() => {
    const onSelectTrack = (event: Event) => {
      const detail = (event as CustomEvent<'new' | 'redesign'>).detail;
      if (detail === 'new' || detail === 'redesign') {
        setSelectedTrack(detail);
      }
    };
    window.addEventListener('select-service-track', onSelectTrack);
    return () => window.removeEventListener('select-service-track', onSelectTrack);
  }, []);

  const tracks = {
    new: {
      badge: 'สำหรับธุรกิจที่เริ่มสร้างเว็บไซต์ใหม่',
      title: 'สร้างเว็บไซต์ธุรกิจใหม่แบบครบวงจร พร้อมยิงแอดและติด Google',
      subtitle:
        'เหมาะสำหรับเจ้าของธุรกิจ SME, คลินิก, บริษัทบริการ หรือแบรนด์ที่อยากมีเว็บไซต์หลักเป็นของตัวเองอย่างมืออาชีพ',
      timeline: 'ระยะเวลาโดยประมาณ 7–21 วัน (ขึ้นอยู่กับขอบเขต)',
      deliverables: [
        'ช่วยวางโครงสร้างหน้าเว็บ (Sitemap) และลำดับการเล่าเรื่องให้ขายได้จริง',
        'ออกแบบหน้าตา UI/UX ใหม่ 100% ให้เข้ากับสีและเอกลักษณ์แบรนด์คุณ',
        'รองรับมือถือ แท็บเล็ต และคอมพิวเตอร์อย่างสมบูรณ์ (Mobile-First)',
        'เชื่อมต่อปุ่ม LINE OA, เบอร์โทร, Google Maps และฟอร์มติดต่อครบครัน',
        'ตั้งค่า SEO พื้นฐาน, OpenGraph แชร์ LINE/FB สวยงาม พร้อมติด GA4 & Meta Pixel',
        'บริการช่วยจดโดเมน .com และติดตั้ง SSL ความปลอดภัย (HTTPS) ให้พร้อมใช้งาน',
      ],
      ctaLabel: 'ทัก LINE วางโครงสร้างเว็บใหม่ฟรี (24 ชม.)',
      ctaEvent: 'WebDesign_ServiceTrack_New_LINE',
    },
    redesign: {
      badge: 'สำหรับธุรกิจที่มีเว็บไซต์เก่าอยู่แล้ว',
      title: 'ปรับโฉมและยกเครื่องเว็บไซต์เก่าให้ทันสมัย โหลดไว และปิดการขายได้ดีกว่าเดิม',
      subtitle:
        'เหมาะสำหรับธุรกิจที่เว็บเดิมช้า เปิดในมือถือเพี้ยน ดีไซน์ล้าสมัย หรืออยากย้ายออกจากระบบเก่าที่แก้ไขลำบาก',
      timeline: 'ระยะเวลาโดยประมาณ 10–25 วัน (เว็บเก่าไม่ล่มระหว่างทำ)',
      deliverables: [
        'วิเคราะห์จุดอ่อนเว็บเก่าฟรี (ความเร็ว, มือถือ, โครงสร้าง SEO และจุดปิดการขาย)',
        'รีดีไซน์หน้าตาใหม่ให้ดูพรีเมียม น่าเชื่อถือ และสื่อสารจุดขายชัดเจนขึ้น',
        'ปรับโครงสร้างโค้ดใหม่ให้โหลดเร็วระดับ 90+ PageSpeed ช่วยลดค่าโฆษณา',
        'ย้ายข้อมูล บทความ และตั้งค่า URL Redirect เพื่อรักษาอันดับ Google เดิมไม่ให้ตก',
        'เชื่อมต่อโดเมนเดิมอย่างราบรื่น เปลี่ยนผ่านโดยไม่ทำให้เว็บล่มหรืออีเมลบริษัทมีปัญหา',
        'ส่งมอบ Source Code 100% พร้อมแนะนำวิธีดูแลและอัปเดตข้อมูลในอนาคต',
      ],
      ctaLabel: 'ส่งลิงก์เว็บเก่าให้ช่วยวิเคราะห์ฟรีทาง LINE',
      ctaEvent: 'WebDesign_ServiceTrack_Redesign_LINE',
    },
  };

  const current = tracks[selectedTrack];

  const handleTrackChange = (track: 'new' | 'redesign') => {
    setSelectedTrack(track);
    trackSalesPageEvent('service_track_toggle', track);
  };

  return (
    <section id="services" className="py-14 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold mb-3">
            เลือกบริการที่ตรงกับธุรกิจคุณ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
            คุณต้องการ &ldquo;สร้างเว็บใหม่&rdquo; หรือ &ldquo;ปรับปรุงเว็บเก่า&rdquo;?
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            กดสลับเพื่อดูรายละเอียดสิ่งที่คุณจะได้รับในแต่ละรูปแบบ
          </p>
        </div>

        {/* Interactive 2-Track Toggle */}
        <div className="max-w-xl mx-auto p-1.5 rounded-2xl bg-slate-100 border border-slate-200 grid grid-cols-2 gap-1.5 mb-8">
          <button
            type="button"
            onClick={() => handleTrackChange('new')}
            className={`flex items-center justify-center gap-2 py-3 sm:py-3.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedTrack === 'new'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${selectedTrack === 'new' ? 'text-[#2bccaf]' : 'text-teal-600'}`} />
            <span>สร้างเว็บไซต์ใหม่</span>
          </button>

          <button
            type="button"
            onClick={() => handleTrackChange('redesign')}
            className={`flex items-center justify-center gap-2 py-3 sm:py-3.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
              selectedTrack === 'redesign'
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${selectedTrack === 'redesign' ? 'text-[#2bccaf]' : 'text-sky-600'}`} />
            <span>ปรับปรุง / รีโนเวทเว็บเก่า</span>
          </button>
        </div>

        {/* Active Track Details Card */}
        <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-teal-700 text-xs font-bold">
                {selectedTrack === 'new' ? (
                  <Layers className="w-3.5 h-3.5" />
                ) : (
                  <TrendingUp className="w-3.5 h-3.5" />
                )}
                <span>{current.badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 shrink-0 self-start lg:self-center">
              <Clock className="w-4 h-4 text-teal-600 shrink-0" />
              <span>{current.timeline}</span>
            </div>
          </div>

          {/* Deliverables Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {current.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-slate-200/80"
              >
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Track CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <p className="text-xs sm:text-sm text-slate-500 text-center sm:text-left">
              ยังไม่แน่ใจว่าควรเลือกแบบไหน? ทักมาคุยโจทย์ก่อนได้เลย ทีมงานช่วยแนะนำตรงไปตรงมา
            </p>
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactEvent(current.ctaEvent)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-extrabold text-sm shadow-md shadow-emerald-500/20 hover:shadow-lg transition-all shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>{current.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
