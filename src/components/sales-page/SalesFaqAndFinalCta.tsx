'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronDown,
  Phone,
  CheckCircle2,
  Mail,
  MapPin,
  CalendarClock,
  Flame,
  HelpCircle,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { trackContactEvent, trackSalesPageEvent } from '@/lib/analytics';
import { getThaiMonthEndPromo, type ThaiMonthEndPromo } from '@/lib/promoDate';
import LineLogoIcon from './LineLogoIcon';
import { ScrollReveal } from './ScrollReveal';

const LINE_URL = 'https://lin.ee/h4oaM2D';

export default function SalesFaqAndFinalCta() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [promoDeadline, setPromoDeadline] = useState<ThaiMonthEndPromo | null>(null);
  const [currentYear, setCurrentYear] = useState<number>(2026);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Interactive 3-Step Brief Builder state for Section 6
  const [briefService, setBriefService] = useState('สร้างเว็บไซต์ธุรกิจใหม่');
  const [briefIndustry, setBriefIndustry] = useState('บริษัท / ธุรกิจบริการ');
  const [briefGoal, setBriefGoal] = useState('เน้นยิง Google Ads ปิดการขาย');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setPromoDeadline(getThaiMonthEndPromo());
    const bkkYear = Number(
      new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Bangkok', year: 'numeric' }).format(new Date())
    );
    if (!Number.isNaN(bkkYear)) {
      setCurrentYear(bkkYear);
    }

    const params = new URLSearchParams(window.location.search);
    const param = params.get('mode') || params.get('track');
    if (param === 'redesign') {
      setBriefService('รีโนเวท / ปรับปรุงเว็บเก่า');
    }

    const onSelectTrack = (event: Event) => {
      const detail = (event as CustomEvent<'new' | 'redesign'>).detail;
      if (detail === 'new') {
        setBriefService('สร้างเว็บไซต์ธุรกิจใหม่');
      } else if (detail === 'redesign') {
        setBriefService('รีโนเวท / ปรับปรุงเว็บเก่า');
      }
    };
    window.addEventListener('select-service-track', onSelectTrack);

    return () => {
      window.removeEventListener('select-service-track', onSelectTrack);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const generatedBrief = `สนใจโปรเว็บไซต์ธุรกิจ ฿7,990 ครับ • ต้องการ: ${briefService} | ธุรกิจ: ${briefIndustry} | เป้าหมาย: ${briefGoal} (ขอรับโครงสร้างฟรีใน 24 ชม.)`;

  const handleCopyBrief = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(generatedBrief);
        success = true;
      }
    } catch {
      success = false;
    }

    // Fallback for LINE / Facebook In-App Browsers and older iOS Safari
    if (!success && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = generatedBrief;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      trackSalesPageEvent('final_brief_copy', `${briefService}_${briefIndustry}`);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    }
  };

  const faqs = [
    {
      q: 'ราคาโปรโมชัน 7,990 บาท รวมอะไรบ้าง มีค่าใช้จ่ายแอบแฝงไหม?',
      a: 'ราคา 7,990 บาท (จากปกติ 14,990 บาท) รวมออกแบบ Custom 100% เฉพาะแบรนด์คุณ, รองรับมือถือ & SEO, ติดตั้งแท็กวัดผล Google Ads / GA4, เชื่อมปุ่ม LINE OA และส่งมอบ Full Source Code เป็นกรรมสิทธิ์ลูกค้า 100% ไม่มีค่าเช่ารายเดือนแอบแฝงครับ (ยกเว้นค่าจด/ต่ออายุโดเมนเนมตามจริงของนายทะเบียน)',
    },
    {
      q: 'ใช้เวลาทำเว็บไซต์กี่วันเสร็จ?',
      a: 'ส่งมอบไวภายใน 7–14 วัน หลังจากสรุปข้อมูลและยืนยันดีไซน์เรียบร้อยแล้วครับ โดยสามารถเปิดดูความคืบหน้าบนลิงก์ทดสอบจริงได้ตลอดการทำงาน',
    },
    {
      q: 'มีเว็บไซต์เก่าอยู่แล้ว ถ้าให้รีโนเวทใหม่ โดเมนเดิมและอันดับ Google จะหายไหม?',
      a: 'ไม่หายครับ ทีมงานจะสร้างเว็บใหม่บนเซิร์ฟเวอร์ทดสอบก่อนจนเสร็จสมบูรณ์ จากนั้นค่อยสลับโดเมนเดิมมาเชื่อมพร้อมตั้งค่า Redirect อย่างถูกต้อง เว็บเดิมไม่ล่ม อีเมลองค์กรไม่กระทบ และรักษาอันดับ SEO เดิมได้ต่อเนื่องครับ',
    },
    {
      q: 'ยังไม่มีรูปภาพหรือข้อความสำหรับลงเว็บไซต์เลย เริ่มทำได้ไหม?',
      a: 'เริ่มได้ทันทีครับ เพียงเล่าข้อมูลธุรกิจ จุดเด่นสินค้า หรือส่งลิงก์เพจ Facebook/LINE ที่มีอยู่ ทีมงานช่วยเรียบเรียงข้อความขาย (Copywriting) และวางโครงสร้างหน้าเว็บให้ดูก่อนฟรีภายใน 24 ชม.',
    },
    {
      q: 'การชำระเงินแบ่งจ่ายเป็นงวดได้ไหม?',
      a: 'แบ่งชำระตามความคืบหน้าของงานชัดเจนครับ ไม่ต้องจ่ายก้อนเดียวทั้งหมด ทีมงานจัดทำรายละเอียดขอบเขตงานและงวดชำระเงินชัดเจนก่อนเริ่มงานทุกโปรเจกต์',
    },
    {
      q: 'หลังจากเปิดใช้งานจริงแล้ว ถ้าอยากแก้ไขข้อความหรือเพิ่มฟังก์ชันภายหลังทำยังไง?',
      a: 'มีทีมผู้พัฒนาตัวจริงคอยดูแลหลังการขายต่อเนื่องครับ และเนื่องจากคุณเป็นเจ้าของ Source Code 100% จึงสามารถต่อยอดเพิ่มหน้า เพิ่มระบบจองคิว หรือขยายเป็นร้านค้าออนไลน์ในอนาคตได้ไม่จำกัด',
    },
  ];

  const handleToggleFaq = (idx: number, question: string) => {
    const next = openIdx === idx ? null : idx;
    setOpenIdx(next);
    if (next !== null) {
      trackSalesPageEvent('faq_open', question);
    }
  };

  return (
    <>
      {/* ===================================================================== */}
      {/* SECTION 5: FAQ (Smooth Animated 2-Column Clean Corporate Layout) */}
      {/* ===================================================================== */}
      <section
        id="faq"
        className="relative w-full py-12 sm:py-24 bg-white border-t border-slate-200/80 scroll-mt-20 sm:scroll-mt-24 overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-14 items-start">
            {/* Left Sticky Intro & Direct Question Box (Quick-Ask card moves cleanly on mobile) */}
            <ScrollReveal direction="up" className="lg:col-span-4 lg:sticky lg:top-24 space-y-4 sm:space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.015em]">
                <HelpCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>คำถามที่พบบ่อย (FAQ)</span>
              </div>

              <h2 className="text-[22px] sm:text-[34px] font-bold text-slate-900 tracking-[0.01em] leading-[1.35]">
                คลายทุกข้อสงสัย{' '}
                <span className="text-teal-600">ก่อนเริ่มทำเว็บไซต์</span>
              </h2>

              <p className="text-[13.5px] sm:text-[15px] text-slate-600 tracking-[0.01em] leading-[1.7] sm:leading-[1.8]">
                รวมคำตอบที่เจ้าของธุรกิจถามบ่อยที่สุดทั้งเรื่องราคา ฿7,990 ระยะเวลา และการปรับปรุงเว็บเก่า
              </p>

              {/* Quick Ask Card (Desktop sidebar — shown below FAQ on mobile via duplicate-free responsive placement) */}
              <div className="hidden lg:block rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3.5 hover:border-teal-300 transition-colors">
                <div className="text-sm font-bold text-slate-900 tracking-[0.01em]">
                  มีคำถามเฉพาะสำหรับธุรกิจของคุณ?
                </div>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-[1.7] tracking-[0.01em]">
                  ทักมาสอบถามหรือส่งลิงก์เว็บเก่าให้ทีมงานช่วยประเมินได้ฟรี ไม่มีข้อผูกมัดครับ
                </p>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactEvent('WebDesign_FAQ_Sidebar_LINE')}
                  className="cta-shimmer w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-xs sm:text-sm tracking-[0.015em] shadow-md shadow-emerald-500/20 hover:shadow-lg transition-all"
                >
                  <LineLogoIcon className="w-5 h-5" />
                  <span>ทัก LINE ถามทีมผู้พัฒนาฟรี</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Right Smooth Animated Accordion List */}
            <div className="lg:col-span-8 space-y-2.5 sm:space-y-3.5">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <ScrollReveal key={idx} delayMs={idx * 45}>
                    <div
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? 'bg-teal-50/35 border-teal-300 shadow-md shadow-teal-900/5'
                          : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleFaq(idx, item.q)}
                        aria-expanded={isOpen}
                        className="w-full px-4 sm:px-6 py-3.5 sm:py-5 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer"
                      >
                        <span className="text-[13.5px] sm:text-base font-bold text-slate-900 tracking-[0.01em] leading-snug">
                          {item.q}
                        </span>
                        <span
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isOpen ? 'bg-teal-600 text-white rotate-180' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" />
                        </span>
                      </button>

                      {/* Smooth GPU Grid-Row Transition */}
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-2 text-[12.5px] sm:text-[14.5px] text-slate-600 leading-[1.75] sm:leading-[1.8] tracking-[0.01em] border-t border-teal-200/50">
                            {item.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: INTERACTIVE FULL-WIDTH 3D CLOSING OFFER + BRIEF BUILDER */}
      {/* ===================================================================== */}
      <section className="relative w-full py-12 sm:py-24 lg:py-28 bg-[#07101c] text-white overflow-hidden">
        <Image
          src="/images/pricing-3d-backdrop.jpg"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center opacity-70 pointer-events-none select-none"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07101c]/85 via-[#07101c]/60 to-[#07101c]/95 pointer-events-none" />

        <ScrollReveal className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 text-center space-y-5 sm:space-y-7">
          {/* Auto-Updating Promo Deadline Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-2 sm:px-4 rounded-2xl sm:rounded-full bg-amber-400/15 backdrop-blur-md border border-amber-300/40 text-amber-200 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.01em] shadow-sm">
            <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 fill-amber-400 shrink-0" />
            <span>
              โปร <strong className="text-white">฿7,990</strong> (ปกติ ฿14,990)
            </span>
            <span className="text-amber-300/60">•</span>
            <span className="inline-flex items-center gap-1 text-white font-bold">
              <CalendarClock className="w-3.5 h-3.5 text-amber-300" />
              สิ้นสุด {promoDeadline ? promoDeadline.endDateText : 'สิ้นเดือนนี้'}
            </span>
            {promoDeadline && (
              <span className="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[10.5px] sm:text-[11px] font-extrabold">
                {promoDeadline.daysLeftText}
              </span>
            )}
          </div>

          <h2 className="text-[24px] sm:text-[38px] lg:text-[46px] font-bold tracking-[0.01em] leading-[1.35]">
            พร้อมปั้นเว็บธุรกิจให้เป็น{' '}
            <span className="text-[#2bccaf]">&ldquo;นักขาย 24 ชม.&rdquo;</span>{' '}
            หรือยัง?
          </h2>

          <p className="text-[13.5px] sm:text-base lg:text-lg text-slate-200 leading-[1.7] sm:leading-[1.8] tracking-[0.01em] max-w-3xl mx-auto">
            แตะเลือกโจทย์ธุรกิจ 3 ข้อด้านล่าง เพื่อสร้างข้อความส่งทาง LINE และรับ{' '}
            <strong className="text-white">โครงสร้างเว็บไซต์ฟรีใน 24 ชม.</strong>
          </p>

          {/* INTERACTIVE 3-STEP PRE-CHAT BRIEF BUILDER */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 text-left pt-1 max-w-4xl mx-auto">
            {/* Step 1 Selector */}
            <div className="rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 p-4 sm:p-5 space-y-2.5 sm:space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2bccaf]">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#2bccaf] text-slate-950 flex items-center justify-center shrink-0 text-[11px]">
                  1
                </span>
                <span>รูปแบบที่ต้องการ</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {['สร้างเว็บไซต์ธุรกิจใหม่', 'รีโนเวท / ปรับปรุงเว็บเก่า'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBriefService(opt)}
                    className={`px-3 py-2 rounded-xl text-[11.5px] sm:text-xs font-semibold transition-all cursor-pointer ${
                      briefService === opt
                        ? 'bg-[#2bccaf] text-slate-950 font-bold shadow-sm'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 Selector */}
            <div className="rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 p-4 sm:p-5 space-y-2.5 sm:space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2bccaf]">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#2bccaf] text-slate-950 flex items-center justify-center shrink-0 text-[11px]">
                  2
                </span>
                <span>กลุ่มธุรกิจของคุณ</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {['บริษัท / ธุรกิจบริการ', 'คลินิก / สุขภาพ', 'อสังหาฯ / โครงการ', 'ร้านค้า / B2B'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setBriefIndustry(opt)}
                    className={`px-3 py-1.5 rounded-xl text-[11.5px] sm:text-xs font-semibold transition-all cursor-pointer ${
                      briefIndustry === opt
                        ? 'bg-[#2bccaf] text-slate-950 font-bold shadow-sm'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 Selector */}
            <div className="rounded-2xl bg-slate-950/70 backdrop-blur-xl border border-white/15 p-4 sm:p-5 space-y-2.5 sm:space-y-3 shadow-lg">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2bccaf]">
                <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#2bccaf] text-slate-950 flex items-center justify-center shrink-0 text-[11px]">
                  3
                </span>
                <span>เป้าหมายหลัก</span>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {['เน้นยิง Google Ads ปิดการขาย', 'เน้นภาพลักษณ์น่าเชื่อถือ', 'เน้นจองคิว / รับใบเสนอราคา'].map(
                  (opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setBriefGoal(opt)}
                      className={`px-3 py-1.5 rounded-xl text-[11.5px] sm:text-xs font-semibold transition-all cursor-pointer ${
                        briefGoal === opt
                          ? 'bg-[#2bccaf] text-slate-950 font-bold shadow-sm'
                          : 'bg-white/10 text-slate-200 hover:bg-white/20'
                      }`}
                    >
                      {opt}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Live Generated Brief Preview + 1-Click Copy */}
          <div className="max-w-4xl mx-auto rounded-2xl bg-slate-950/75 backdrop-blur-xl border border-[#2bccaf]/35 p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-left">
            <div className="space-y-1">
              <div className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#2bccaf]">
                ข้อความสรุปโจทย์พร้อมส่ง LINE:
              </div>
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{generatedBrief}</p>
            </div>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white shrink-0 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#2bccaf]" />
                  <span className="text-[#2bccaf]">คัดลอกแล้ว!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-300" />
                  <span>คัดลอกข้อความ</span>
                </>
              )}
            </button>
          </div>

          {/* Primary Final CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1">
            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                handleCopyBrief();
                trackContactEvent('WebDesign_FinalOffer_LINE');
              }}
              className="cta-shimmer inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-[14px] sm:text-base tracking-[0.015em] shadow-xl shadow-emerald-500/35 hover:scale-[1.02] active:scale-[0.98] transition-all border border-emerald-300/30"
            >
              <LineLogoIcon className="w-6 h-6" />
              <span>คัดลอก &amp; เปิด LINE รับสิทธิ์ ฿7,990</span>
            </a>

            <a
              href="tel:0924797666"
              onClick={() => trackContactEvent('WebDesign_FinalOffer_Phone')}
              className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold text-sm sm:text-base tracking-[0.01em] transition-all"
            >
              <Phone className="w-4 h-4 text-[#2bccaf]" />
              <span>โทรปรึกษา: 092-479-7666</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11.5px] sm:text-[13px] text-slate-300 tracking-[0.01em] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2bccaf]" />
              ตอบกลับไวโดยทีมผู้พัฒนาตัวจริง
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2bccaf]" />
              คุยก่อนได้ ไม่มีผูกมัด
            </span>
          </div>
        </ScrollReveal>
      </section>

      {/* ===================================================================== */}
      {/* CLEAN LIGHT CORPORATE FOOTER */}
      {/* ===================================================================== */}
      <footer className="bg-slate-50/70 border-t border-slate-200/90 pt-9 sm:pt-11 pb-24 md:pb-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Top Row: Brand & Contact Chips */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6 pb-6 sm:pb-7 border-b border-slate-200/80">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-sm p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/logo.png"
                  alt="InnovaTech Solutions"
                  width={32}
                  height={32}
                  loading="lazy"
                  className="object-contain"
                />
              </div>
              <div>
                <div className="text-[15px] sm:text-base font-black text-slate-900 tracking-tight">
                  INNOVA<span className="text-teal-600">TECH</span> SOLUTIONS
                </div>
                <div className="text-[11.5px] sm:text-xs text-slate-500 tracking-[0.01em] leading-relaxed">
                  รับทำเว็บไซต์ธุรกิจ ปรับปรุงเว็บเก่า &amp; พัฒนาระบบ Custom 100%
                </div>
              </div>
            </div>

            <div className="w-full lg:w-auto grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-x-5 sm:gap-y-2.5 text-xs sm:text-sm text-slate-600">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactEvent('WebDesign_Footer_LINE')}
                className="inline-flex items-center gap-2 px-3 py-2 sm:p-0 rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 hover:border-teal-300 hover:text-teal-700 font-semibold transition-colors"
              >
                <span className="w-5 h-5 rounded-full bg-[#06C755] flex items-center justify-center p-0.5 shrink-0">
                  <LineLogoIcon className="w-4 h-4" />
                </span>
                <span className="truncate">@innovatech</span>
              </a>
              <a
                href="tel:0924797666"
                onClick={() => trackContactEvent('WebDesign_Footer_Phone')}
                className="inline-flex items-center gap-2 px-3 py-2 sm:p-0 rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 hover:border-teal-300 hover:text-teal-700 font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="truncate">092-479-7666</span>
              </a>
              <a
                href="mailto:akachaiha@gmail.com"
                onClick={() => trackContactEvent('WebDesign_Footer_Email')}
                className="inline-flex items-center gap-2 px-3 py-2 sm:p-0 rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 hover:border-teal-300 hover:text-teal-700 transition-colors min-w-0"
              >
                <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                <span className="truncate">akachaiha@gmail.com</span>
              </a>
              <span className="inline-flex items-center gap-2 px-3 py-2 sm:p-0 rounded-xl sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 text-slate-500">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="truncate">Bangkok, Thailand</span>
              </span>
            </div>
          </div>

          {/* Bottom Row: Structured Nav Pills + PDPA Badge & Clean Single-Line Copyright */}
          <div className="pt-5 sm:pt-6 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <p className="text-[11.5px] sm:text-xs text-slate-400 text-center sm:text-left tracking-[0.01em] leading-relaxed">
              © {currentYear} InnovaTech Solutions · innovatechth.com
              <span className="hidden sm:inline"> · All rights reserved.</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
              {/* Quick Section Links */}
              <div className="flex items-center justify-center gap-2 sm:gap-5">
                <a
                  href="#pricing"
                  className="px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 text-[11.5px] sm:text-xs font-medium text-slate-600 hover:text-teal-700 hover:border-teal-300 transition-colors whitespace-nowrap"
                >
                  แพ็กเกจ ฿7,990
                </a>
                <a
                  href="#portfolio"
                  className="px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 text-[11.5px] sm:text-xs font-medium text-slate-600 hover:text-teal-700 hover:border-teal-300 transition-colors whitespace-nowrap"
                >
                  ผลงานจริง
                </a>
                <a
                  href="#faq"
                  className="px-3 py-1.5 sm:p-0 rounded-full sm:rounded-none bg-white sm:bg-transparent border border-slate-200/80 sm:border-0 text-[11.5px] sm:text-xs font-medium text-slate-600 hover:text-teal-700 hover:border-teal-300 transition-colors whitespace-nowrap"
                >
                  คำถามที่พบบ่อย
                </a>
              </div>

              {/* Dedicated Legal / PDPA Link */}
              <Link
                href="/privacy-policy"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:py-0 sm:px-0 sm:pl-4 sm:border-l sm:border-slate-200 rounded-full sm:rounded-none bg-teal-50/70 sm:bg-transparent border border-teal-200/70 sm:border-y-0 sm:border-r-0 text-[11.5px] sm:text-xs font-semibold text-teal-700 sm:text-slate-600 hover:text-teal-700 transition-colors whitespace-nowrap"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>นโยบายความเป็นส่วนตัว</span>
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* 📱 MOBILE STICKY BOTTOM CONVERSION BAR (Crisp Single-Line Fit + iPhone Home Indicator Safe-Area) */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(15,23,42,0.08)]">
        <div className="flex items-center gap-2 max-w-lg mx-auto">
          <a
            href="tel:0924797666"
            onClick={() => trackContactEvent('WebDesign_StickyMobile_Phone')}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs shrink-0 active:scale-95 transition-all"
            aria-label="โทรปรึกษา"
          >
            <Phone className="w-4 h-4 text-teal-700" />
            <span>โทรเลย</span>
          </a>

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactEvent('WebDesign_StickyMobile_LINE')}
            className="cta-shimmer flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-[13px] tracking-[0.01em] shadow-md shadow-emerald-500/25 active:scale-[0.98] transition-all whitespace-nowrap"
          >
            <LineLogoIcon className="w-5 h-5" />
            <span>ทัก LINE จองโปร ฿7,990</span>
          </a>
        </div>
      </div>

      {/* 💻 DESKTOP FLOATING LIGHT CORPORATE LINE PILL */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackContactEvent('WebDesign_FloatingDesktop_LINE')}
          className="cta-shimmer inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm tracking-[0.01em] shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all border-2 border-white"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-100" />
          </span>
          <LineLogoIcon className="w-5 h-5" />
          <span>วางโครงสร้างฟรี (โปร ฿7,990)</span>
        </a>
      </div>
    </>
  );
}
