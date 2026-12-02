'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  RefreshCw,
  ArrowRight,
  Code2,
  CalendarClock,
  Flame,
} from 'lucide-react';
import { trackContactEvent, trackSalesPageEvent } from '@/lib/analytics';
import { getThaiMonthEndPromo, type ThaiMonthEndPromo } from '@/lib/promoDate';
import LineLogoIcon from './LineLogoIcon';
import { ScrollReveal, TiltCard } from './ScrollReveal';

const LINE_URL = 'https://lin.ee/h4oaM2D';

export default function SalesPackages() {
  const [promoDeadline, setPromoDeadline] = useState<ThaiMonthEndPromo | null>(null);
  const [mode, setMode] = useState<'new' | 'redesign'>('new');
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    setPromoDeadline(getThaiMonthEndPromo());

    const params = new URLSearchParams(window.location.search);
    const param = params.get('mode') || params.get('track');
    if (param === 'redesign') {
      setMode('redesign');
    }

    const onSelectTrack = (event: Event) => {
      const detail = (event as CustomEvent<'new' | 'redesign'>).detail;
      if (detail === 'new' || detail === 'redesign') {
        setMode(detail);
      }
    };
    window.addEventListener('select-service-track', onSelectTrack);
    return () => window.removeEventListener('select-service-track', onSelectTrack);
  }, []);

  const switchMode = (next: 'new' | 'redesign') => {
    setMode(next);
    trackSalesPageEvent('pricing_mode_switch', next);
  };

  const deliverablesByMode = {
    new: {
      headingNote: 'โหมดสร้างเว็บไซต์ธุรกิจใหม่ (ครบตั้งแต่ 0 จนพร้อมยิงแอด)',
      items: [
        {
          title: 'ออกแบบ Custom 100% เฉพาะแบรนด์คุณ',
          desc: 'ไม่ใช้เทมเพลตสำเร็จรูปซ้ำใคร วางลำดับเนื้อหาแบบ Sales Page เพื่อปิดการขาย',
        },
        {
          title: 'ช่วยวางโครงสร้างหน้าเว็บ & เรียบเรียงคำขาย',
          desc: 'ยังไม่มีข้อความหรือโครงสร้าง ทีมงานช่วยวางแผนและจัดเรียงจุดขายให้ครบ',
        },
        {
          title: 'รองรับมือถือ & แท็บเล็ต 100% (Mobile-First)',
          desc: 'เปิดสวย อ่านง่ายสบายตา ปุ่มทัก LINE และปุ่มโทรกดง่ายพอดีนิ้วโป้งทุกหน้าจอ',
        },
        {
          title: 'เว็บโหลดไวระดับเสี้ยววินาที (PageSpeed สูง)',
          desc: 'พัฒนาด้วยเทคโนโลยี Next.js + บีบอัดภาพสมัยใหม่ ช่วยลดค่าโฆษณา Google Ads',
        },
        {
          title: 'พร้อมยิงแอด Google Ads & วัดผลทันที',
          desc: 'ติดตั้ง Google Analytics 4, Google Tag & ปุ่มวัดผล Conversion ครบทุกจุด',
        },
        {
          title: 'โครงสร้าง SEO + แชร์ลิงก์ LINE/FB สวยงาม',
          desc: 'ตั้งค่า Title, Description, Sitemap และรูปพรีวิว OpenGraph คมชัดพร้อมติด Google',
        },
        {
          title: 'เชื่อมต่อช่องทางปิดดีลครบทุกจุด',
          desc: 'ปุ่มทัก LINE OA, ปุ่มโทรออกทันที, Facebook, อีเมล และแผนที่ Google Maps',
        },
        {
          title: 'ส่งมอบ Full Source Code กรรมสิทธิ์ 100%',
          desc: 'เป็นเจ้าของเว็บไซต์และโค้ดเต็มสิทธิ์ ไม่มีค่าเช่ารายเดือนหรือค่าธรรมเนียมแอบแฝง',
        },
      ],
    },
    redesign: {
      headingNote: 'โหมดปรับปรุง / รีโนเวทเว็บไซต์เก่า (ยกเครื่องใหม่ โดเมน & SEO ไม่หาย)',
      items: [
        {
          title: 'วิเคราะห์จุดอ่อนเว็บเก่าฟรี (UX / Speed / SEO)',
          desc: 'เช็กปัญหาเว็บเดิมที่ทำให้ลูกค้ากดออก แล้ววางโครงสร้างใหม่เพื่อเพิ่มอัตราปิดดีล',
        },
        {
          title: 'รีดีไซน์หน้าตาใหม่ให้ทันสมัยและดูแพงขึ้น',
          desc: 'พลิกโฉมเว็บเก่าให้ดูพรีเมียมน่าเชื่อถือระดับองค์กร สะท้อนคุณภาพธุรกิจจริง',
        },
        {
          title: 'แก้ปัญหาเปิดในมือถือเพี้ยน 100%',
          desc: 'ปรับ Layout ใหม่แบบ Mobile-First ตัวอักษรอ่านง่าย ปุ่มทัก LINE กดสะดวก',
        },
        {
          title: 'ย้ายข้อมูล & ตั้ง URL Redirect รักษาอันดับ Google',
          desc: 'เชื่อมโดเมนเดิมอย่างราบรื่น เว็บเก่าไม่ล่ม อีเมลบริษัทไม่กระทบ อันดับ SEO ไม่ตก',
        },
        {
          title: 'เร่งความเร็วเว็บใหม่ให้โหลดไวกว่าเดิมหลายเท่า',
          desc: 'เปลี่ยนโครงสร้างเป็น Next.js + บีบอัดรูป AVIF/WebP ลดค่าคลิก Google Ads',
        },
        {
          title: 'อัปเกรดระบบวัดผลแอด & OpenGraph แชร์ลิงก์',
          desc: 'ติดตั้ง GA4, Google Tag Conversion และรูปพรีวิวสวยคมเวลาแชร์ใน LINE/FB',
        },
        {
          title: 'ปรับเส้นทางปิดการขายให้ลูกค้าทักง่ายขึ้น',
          desc: 'เพิ่มปุ่ม LINE โลโก้แท้ แถบ Sticky มือถือ และโครงสร้าง FAQ เคลียร์ข้อสงสัย',
        },
        {
          title: 'หลุดจากระบบเช่าเดิม — รับ Source Code 100%',
          desc: 'ส่งมอบโค้ดให้เป็นเจ้าของเต็มสิทธิ์ ไม่ต้องจ่ายค่าเช่าแพลตฟอร์มรายเดือนอีกต่อไป',
        },
      ],
    },
  };

  const activeContent = deliverablesByMode[mode];

  return (
    <section
      id="pricing"
      className="relative w-full overflow-hidden border-y border-slate-200/80 bg-white scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-64px)]">
        {/* LEFT FULL-BLEED HALF: Hybrid 3D Luxury Poster + Interactive Mode Toggle */}
        <div className="lg:col-span-5 relative bg-[#07101c] text-white flex items-center overflow-hidden">
          <Image
            src="/images/pricing-3d-backdrop.jpg"
            alt=""
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center opacity-85 pointer-events-none select-none"
            aria-hidden="true"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#07101c]/85 via-[#07101c]/35 to-[#07101c]/90 pointer-events-none" />

          <ScrollReveal
            direction="left"
            className="relative z-10 w-full max-w-xl ml-auto px-4 sm:px-8 lg:pl-12 lg:pr-10 py-9 sm:py-16 lg:py-20 flex flex-col justify-between gap-5 sm:gap-6"
          >
            {/* TOP: Badge + High-Impact Value Price Block */}
            <div className="space-y-3.5 sm:space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-slate-950/65 backdrop-blur-md border border-[#2bccaf]/45 text-[#2bccaf] text-[11px] sm:text-xs font-bold tracking-[0.015em] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#2bccaf] animate-pulse" />
                <span>ALL-IN-ONE BUSINESS WEBSITE</span>
              </div>

              {/* High-Contrast Promo Value Box */}
              <div className="space-y-2 sm:space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs sm:text-base text-slate-300 font-medium tracking-[0.01em]">
                    จากปกติ{' '}
                    <span className="line-through text-slate-300 font-bold decoration-rose-500 decoration-2">
                      ฿14,990
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-300 text-slate-950 text-[11px] sm:text-xs font-extrabold tracking-[0.01em] shadow-[0_0_20px_rgba(251,191,36,0.45)]">
                    <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-rose-600 fill-rose-500 shrink-0" />
                    <span>ลด 47% • ประหยัด 7,000.-</span>
                  </span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-[46px] sm:text-6xl xl:text-[70px] font-bold bg-gradient-to-b from-white via-white to-teal-100 bg-clip-text text-transparent tracking-normal leading-none drop-shadow-[0_4px_24px_rgba(43,204,175,0.3)]">
                    ฿7,990
                  </span>
                  <span className="text-xs sm:text-base text-slate-200 font-semibold">
                    / จ่ายครั้งเดียวจบ
                  </span>
                </div>

                {/* Auto-Updating End-of-Month Promo Deadline Bar */}
                <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-amber-400/15 backdrop-blur-md border border-amber-300/40 text-amber-200 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.01em] shadow-sm">
                  <CalendarClock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
                  <span>
                    โปรสิ้นสุด{' '}
                    <strong className="text-white font-bold">
                      {promoDeadline ? promoDeadline.endDateText : 'สิ้นเดือนนี้'}
                    </strong>
                  </span>
                  {promoDeadline && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-400/25 text-amber-100 text-[10.5px] sm:text-[11px] font-bold">
                      {promoDeadline.daysLeftText}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-teal-200 font-medium pt-0.5 tracking-[0.01em] leading-relaxed">
                  กดสลับโหมดเพื่อดูสิ่งที่ได้รับ:
                </p>
              </div>

              {/* INTERACTIVE 2-MODE TOGGLE BUTTONS */}
              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => switchMode('new')}
                  className={`rounded-xl py-3 px-3 sm:p-3.5 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    mode === 'new'
                      ? 'bg-[#2bccaf] text-slate-950 shadow-lg shadow-[#2bccaf]/30 scale-[1.02]'
                      : 'bg-slate-950/55 hover:bg-slate-900/80 backdrop-blur-md border border-white/15 text-slate-200'
                  }`}
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>สร้างเว็บใหม่</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchMode('redesign')}
                  className={`rounded-xl py-3 px-3 sm:p-3.5 flex items-center justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    mode === 'redesign'
                      ? 'bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/30 scale-[1.02]'
                      : 'bg-slate-950/55 hover:bg-slate-900/80 backdrop-blur-md border border-white/15 text-slate-200'
                  }`}
                >
                  <RefreshCw className="w-4 h-4 shrink-0" />
                  <span>รีโนเวทเว็บเก่า</span>
                </button>
              </div>
            </div>

            {/* MIDDLE: Frosted Glass Assurances & 3-Metric Strip */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-slate-950/60 backdrop-blur-xl border border-white/15 p-4 sm:p-5 space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-slate-100 tracking-[0.01em] shadow-lg">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Clock className="w-4 h-4 text-[#2bccaf] shrink-0" />
                  <span>ฟรี! วางโครงสร้างเว็บเบื้องต้นให้ดูก่อนใน 24 ชม.</span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#2bccaf] shrink-0" />
                  <span>แบ่งชำระตามงวดงานชัดเจน ไม่ต้องจ่ายก้อนเดียว</span>
                </div>
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Code2 className="w-4 h-4 text-[#2bccaf] shrink-0" />
                  <span>ส่งมอบ Full Source Code เป็นเจ้าของ 100%</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/10 py-2.5 px-1.5 text-center">
                  <div className="text-sm sm:text-lg font-bold text-[#2bccaf]">0.-</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">ค่าเช่ารายเดือน</div>
                </div>
                <div className="rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/10 py-2.5 px-1.5 text-center">
                  <div className="text-sm sm:text-lg font-bold text-white">7–14 วัน</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">พร้อมเปิดใช้งาน</div>
                </div>
                <div className="rounded-xl bg-slate-950/60 backdrop-blur-md border border-white/10 py-2.5 px-1.5 text-center">
                  <div className="text-sm sm:text-lg font-bold text-white">100%</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-300 mt-0.5">กรรมสิทธิ์โค้ด</div>
                </div>
              </div>
            </div>

            {/* BOTTOM: Primary CTA */}
            <div className="space-y-2">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactEvent(`WebDesign_Pricing_7990_${mode}_LINE`)}
                className="cta-shimmer w-full inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-[13.5px] sm:text-base tracking-[0.015em] shadow-xl shadow-emerald-500/35 hover:scale-[1.01] active:scale-[0.98] transition-all border border-emerald-300/30"
              >
                <LineLogoIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                <span>
                  {mode === 'new'
                    ? 'ทัก LINE จองโปร ฿7,990 สร้างเว็บใหม่'
                    : 'ทัก LINE ส่งเว็บเก่าประเมิน ฿7,990'}
                </span>
              </a>
              <p className="text-[11px] sm:text-xs text-slate-300 text-center tracking-[0.01em]">
                คุยโจทย์ก่อนได้ ไม่มีค่าใช้จ่าย • ตอบไวโดยทีมผู้พัฒนาจริง
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* RIGHT FULL-BLEED HALF: Interactive Mode-Responsive Value Stack */}
        <div className="lg:col-span-7 bg-slate-50/70 flex items-center">
          <div className="w-full max-w-3xl mr-auto px-4 sm:px-8 lg:pl-12 lg:pr-12 py-9 sm:py-16 lg:py-20 space-y-5 sm:space-y-7">
            {/* Heading + Interactive Mode Indicator */}
            <ScrollReveal className="space-y-2.5 sm:space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] sm:text-xs font-bold tracking-[0.015em] transition-colors ${
                    mode === 'new'
                      ? 'bg-teal-50 border-teal-200 text-teal-800'
                      : 'bg-sky-50 border-sky-200 text-sky-800'
                  }`}
                >
                  {mode === 'new' ? (
                    <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  )}
                  <span>{activeContent.headingNote}</span>
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] sm:text-xs font-bold">
                  ส่งมอบไว 7–14 วัน
                </span>
              </div>

              <h2 className="text-[22px] sm:text-[34px] xl:text-[38px] font-bold text-slate-900 tracking-[0.01em] leading-[1.35]">
                สิ่งที่คุณจะได้รับครบจบ{' '}
                <span className="text-teal-600">ในราคา 7,990 บาท</span>
              </h2>

              <p className="text-[13.5px] sm:text-base text-slate-600 tracking-[0.01em] leading-[1.7] sm:leading-[1.8]">
                ไม่ต้องสับสนกับแพ็กเกจหลายชั้น จ่ายครั้งเดียวได้ครบทุกอย่างที่ธุรกิจต้องใช้ในการสร้างความน่าเชื่อถือและยิงแอดปิดการขาย
              </p>
            </ScrollReveal>

            {/* 8 Interactive Value Cards (Compact 4+4 expandable on Mobile, all 8 visible on sm+) */}
            <ScrollReveal>
              <div key={mode} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {activeContent.items.map((item, idx) => (
                  <div
                    key={`${mode}-${idx}`}
                    className={!showAllMobile && idx >= 4 ? 'hidden sm:block' : 'block'}
                  >
                    <TiltCard
                      maxTilt={4}
                      className="h-full rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-teal-300 hover:shadow-lg transition-colors"
                    >
                      <div className="p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3">
                        <CheckCircle2
                          className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 mt-0.5 ${
                            mode === 'new' ? 'text-teal-600' : 'text-sky-600'
                          }`}
                        />
                        <div className="space-y-0.5 sm:space-y-1">
                          <h3 className="text-[13px] sm:text-sm font-bold text-slate-900 tracking-[0.01em] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-[11.5px] sm:text-xs text-slate-500 leading-[1.6] tracking-[0.01em]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Mobile-Only Show More / Less Toggle (Keeps mobile scroll super clean!) */}
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="sm:hidden w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 text-teal-700 font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>{showAllMobile ? 'ซ่อนรายการบางส่วน ↑' : 'ดูรายการที่ได้รับครบทั้ง 8 ข้อ (+4 รายการ) ↓'}</span>
            </button>

            {/* Custom System / Add-on Strip */}
            <ScrollReveal delayMs={100}>
              <div className="rounded-2xl bg-white border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm hover:border-teal-300 transition-colors">
                <div className="text-xs sm:text-[13.5px] text-slate-600 leading-[1.65] tracking-[0.01em]">
                  <strong className="text-slate-900 font-bold">ต้องการระบบเฉพาะทางเพิ่มเติม?</strong>{' '}
                  เช่น ระบบจองคิว, ร้านค้าออนไลน์, ระบบสมาชิก หรือ Dashboard หลังบ้าน ประเมินเพิ่มตามฟังก์ชันจริงได้ครับ
                </div>
                <a
                  href={LINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactEvent('WebDesign_Pricing_CustomAddon_LINE')}
                  className="group inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-800 text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>ปรึกษาเพิ่มทาง LINE</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
