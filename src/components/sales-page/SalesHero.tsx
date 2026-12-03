'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowDown,
  Sparkles,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';
import { trackContactEvent, trackSalesPageEvent } from '@/lib/analytics';
import LineLogoIcon from './LineLogoIcon';

const LINE_URL = 'https://lin.ee/h4oaM2D';

export default function SalesHero() {
  const visualRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
  const [selectedGoal, setSelectedGoal] = useState<'new' | 'redesign'>('new');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('mode') || params.get('track');
    if (param === 'redesign') {
      setSelectedGoal('redesign');
    }
  }, []);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = visualRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      sx: px * 100,
      sy: py * 100,
      hovering: true,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    updatePointer(e.clientX, e.clientY);
  };

  const handleVisualLeave = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
  };

  const selectPath = (track: 'new' | 'redesign') => {
    setSelectedGoal(track);
    trackSalesPageEvent('hero_path_click', track === 'new' ? 'new_website' : 'redesign_website');
    window.dispatchEvent(new CustomEvent('select-service-track', { detail: track }));
  };

  return (
    <section className="relative w-full overflow-hidden bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100vh-98px)]">
        {/* Visual Column: Compact Mobile-First 3D Stage (225px on Mobile so Headline & CTA fit Above the Fold!) */}
        <div
          ref={visualRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handleVisualLeave}
          onPointerCancel={handleVisualLeave}
          className="order-1 lg:order-2 lg:col-span-6 relative bg-gradient-to-br from-[#f4fbfb] via-[#edf7f7] to-[#e4f3f3] h-[225px] sm:h-[360px] lg:h-auto lg:min-h-full overflow-hidden flex items-center justify-center"
        >
          {/* Interactive 3D Parallax Image Layer (Zero idle transform for instant LCP paint) */}
          <div
            className="absolute inset-0"
            style={
              tilt.hovering
                ? {
                    transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.04)`,
                    transition: 'transform 140ms ease-out',
                  }
                : {
                    transition: 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }
            }
          >
            <Image
              src="/images/hero-3d-sales.jpg"
              alt="กราฟิก 3D แสดงเว็บไซต์ธุรกิจช่วยเพิ่มยอดขาย สร้างความน่าเชื่อถือ ค้นเจอบน Google และรับลูกค้าทักได้ 24 ชม."
              fill
              sizes="(max-width: 640px) 420px, (max-width: 1024px) 750px, 50vw"
              quality={70}
              className="object-contain sm:object-cover object-center select-none pointer-events-none"
              priority
            />
          </div>

          {/* Interactive Pointer Light Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovering ? 1 : 0,
              background: `radial-gradient(320px circle at ${tilt.sx}% ${tilt.sy}%, rgba(255,255,255,0.42), transparent 65%)`,
            }}
          />

          {/* Soft seamless gradient blend into Left white panel (Desktop) */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white via-white/65 to-transparent pointer-events-none" />
          {/* Soft seamless gradient blend into bottom white panel (Mobile) */}
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />

          {/* Clean Floating Emotional Status Pill (Compact on Mobile so it never covers the 3D graphic) */}
          <div className="absolute top-2.5 right-2.5 sm:top-6 sm:right-6 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-2 rounded-full bg-white/90 backdrop-blur-md border border-teal-200/80 shadow-sm sm:shadow-md text-[10.5px] sm:text-xs font-semibold text-slate-800 tracking-[0.01em]">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>นักขายออนไลน์ 24 ชม.</span>
          </div>
        </div>

        {/* Copy Column: Tuned Mobile Vertical Rhythm so Headline + 2 Cards + Primary LINE CTA fit Above the Fold */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex items-center bg-white">
          <div className="w-full max-w-2xl ml-auto px-4 sm:px-8 lg:pl-12 lg:pr-10 pt-4 pb-8 sm:py-12 lg:py-16 space-y-4 sm:space-y-6">
            {/* Target Audience Pill */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11px] sm:text-[13px] font-semibold tracking-[0.015em]">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-teal-600 shrink-0" />
              <span className="sm:hidden">สร้างเว็บใหม่ &amp; รีโนเวทเว็บเก่า • ราคาเดียว ฿7,990</span>
              <span className="hidden sm:inline">สำหรับธุรกิจ SME &amp; องค์กร • สร้างเว็บใหม่ &amp; รีโนเวทเว็บเก่า</span>
            </div>

            {/* Main Sales Headline */}
            <h1 className="text-[24px] sm:text-[38px] xl:text-[44px] font-bold text-slate-900 tracking-[0.01em] leading-[1.35]">
              ปั้นเว็บให้เป็น{' '}
              <span className="text-teal-600 inline-block">&ldquo;นักขาย 24 ชม.&rdquo;</span>
              <br />
              ที่โหลดไวและปิดดีลได้จริง
            </h1>

            {/* Sub-headline addressing BOTH audiences */}
            <p className="text-[13.5px] sm:text-[17px] text-slate-600 tracking-[0.01em] leading-[1.7] sm:leading-[1.8] max-w-xl">
              ไม่ว่าจะ <strong className="text-slate-900 font-semibold">สร้างเว็บไซต์ธุรกิจใหม่</strong> หรือ{' '}
              <strong className="text-slate-900 font-semibold">ปรับโฉมเว็บเก่าที่ช้าและมือถือเพี้ยน</strong>{' '}
              เราออกแบบ Custom 100% พร้อมรองรับ SEO และยิง Google Ads ทันที
            </p>

            {/* 2 Interactive Side-by-Side Thumb Cards (2 Columns even on Mobile!) */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              <a
                href="#pricing"
                onClick={() => selectPath('new')}
                className={`flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-3 sm:p-4 rounded-2xl border transition-all duration-200 group active:scale-[0.98] sm:hover:-translate-y-0.5 ${
                  selectedGoal === 'new'
                    ? 'bg-teal-50/70 border-teal-400 shadow-sm sm:shadow-md shadow-teal-600/10'
                    : 'bg-slate-50/80 border-slate-200 hover:border-teal-400 hover:bg-white'
                }`}
              >
                <div className="flex items-center sm:items-start gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 sm:space-y-1 min-w-0">
                    <div className="text-[12.5px] sm:text-sm font-bold text-slate-900 tracking-[0.01em] group-hover:text-teal-700 leading-tight">
                      สร้างเว็บใหม่
                    </div>
                    <div className="text-[10.5px] sm:text-xs text-slate-500 leading-[1.45] sm:leading-[1.6] tracking-[0.01em]">
                      เพิ่มความน่าเชื่อถือ &amp; ยิงแอด
                    </div>
                  </div>
                </div>
                <ArrowRight className="hidden sm:block w-4 h-4 text-teal-600 shrink-0 mt-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>

              <a
                href="#pricing"
                onClick={() => selectPath('redesign')}
                className={`flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-3 sm:p-4 rounded-2xl border transition-all duration-200 group active:scale-[0.98] sm:hover:-translate-y-0.5 ${
                  selectedGoal === 'redesign'
                    ? 'bg-sky-50/70 border-sky-400 shadow-sm sm:shadow-md shadow-sky-600/10'
                    : 'bg-slate-50/80 border-slate-200 hover:border-sky-400 hover:bg-white'
                }`}
              >
                <div className="flex items-center sm:items-start gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                    <RefreshCw className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 sm:space-y-1 min-w-0">
                    <div className="text-[12.5px] sm:text-sm font-bold text-slate-900 tracking-[0.01em] group-hover:text-sky-700 leading-tight">
                      ปรับปรุงเว็บเก่า
                    </div>
                    <div className="text-[10.5px] sm:text-xs text-slate-500 leading-[1.45] sm:leading-[1.6] tracking-[0.01em]">
                      แก้เว็บช้า มือถือเพี้ยน
                    </div>
                  </div>
                </div>
                <ArrowRight className="hidden sm:block w-4 h-4 text-sky-600 shrink-0 mt-1 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>

            {/* Primary & Secondary CTAs (Thumb-Friendly Full-Width on Mobile) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5 pt-0.5">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContactEvent('WebDesign_Hero_Primary_LINE')}
                className="cta-shimmer inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-[14px] sm:text-[15px] tracking-[0.015em] shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/35 hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                <LineLogoIcon className="w-6 h-6" />
                <span>ทัก LINE วางโครงสร้างฟรี (24 ชม.)</span>
              </a>

              <a
                href="#pricing"
                onClick={() => trackSalesPageEvent('hero_secondary_click', 'view_pricing_7990')}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-4 rounded-xl bg-white hover:bg-teal-50/60 text-slate-900 font-bold text-[13.5px] sm:text-[15px] tracking-[0.01em] border border-slate-300 hover:border-teal-400 active:scale-[0.98] transition-all"
              >
                <span>ดูรายละเอียดราคาเดียว 7,990.-</span>
                <ArrowDown className="w-4 h-4 text-teal-600 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Trust Micro-Bar (Clean compact wrap on mobile) */}
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 pt-3 border-t border-slate-200/80 text-[11.5px] sm:text-[13px] text-slate-600 font-medium tracking-[0.01em]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 shrink-0" />
                ราคาเดียว 7,990.- จบครบ
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 shrink-0" />
                รองรับมือถือ &amp; SEO 100%
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-teal-600 shrink-0" />
                ส่งมอบ Source Code 100%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
