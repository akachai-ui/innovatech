'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { ScrollReveal, TiltCard } from './ScrollReveal';
import { trackSalesPageEvent } from '@/lib/analytics';

export default function SalesProcessAndTrust() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const stepScrollRef = useRef<HTMLDivElement>(null);

  const steps = [
    {
      num: '01',
      time: 'ภายใน 24 ชม.',
      progress: 25,
      image: '/images/step1-blueprint-3d.jpg',
      title: 'ทัก LINE รับโครงสร้างฟรี',
      desc: 'เล่าประเภทธุรกิจหรือส่งลิงก์เว็บเก่า ทีมงานวางโครงสร้างให้ดูก่อนฟรี ไม่มีผูกมัด',
      deliverable: 'ได้แผนโครงสร้างหน้าเว็บ + ขอบเขตงานชัดเจนภายใน 24 ชม.',
    },
    {
      num: '02',
      time: 'วันที่ 2–5',
      progress: 50,
      image: '/images/step2-design-3d.jpg',
      title: 'ออกแบบหน้าตาเฉพาะแบรนด์',
      desc: 'ดีไซน์ UX/UI ใหม่ 100% ส่งให้ตรวจและปรับแก้จนลงตัวก่อนเขียนโค้ดจริง',
      deliverable: 'เห็นภาพหน้าตาเว็บไซต์จริงของแบรนด์คุณก่อนเริ่มพัฒนา',
    },
    {
      num: '03',
      time: 'วันที่ 6–12',
      progress: 75,
      image: '/images/step3-staging-3d.jpg',
      title: 'ตรวจงานบนลิงก์ทดสอบจริง',
      desc: 'เปิดลองเล่นบนมือถือและคอมพิวเตอร์ได้จริง เช็กความเร็วและทุกปุ่มก่อนขึ้นระบบ',
      deliverable: 'ลองกดเล่นทุกปุ่มบนมือถือจริง + ตรวจสอบความเร็ว PageSpeed',
    },
    {
      num: '04',
      time: 'วันที่ 7–14',
      progress: 100,
      image: '/images/step4-launch-3d.jpg',
      title: 'เปิดใช้งานจริง + รับโค้ด 100%',
      desc: 'เชื่อมโดเมน ติด SSL & แท็ก Google Ads ส่งมอบโค้ด 100% พร้อมดูแลหลังการขาย',
      deliverable: 'ขึ้นโดเมนจริงพร้อมยิง Google Ads + รับ Full Source Code 100%',
    },
  ];

  const clientLogos = [
    { id: 'chicai', src: '/images/chicailogo.png', alt: 'CHICAI Logo', width: 54, height: 54 },
    {
      id: 'swu',
      src: '/images/Srinakharinwirot_Logo.png',
      alt: 'Srinakharinwirot University Logo',
      width: 54,
      height: 54,
    },
    {
      id: 'cci',
      src: '/images/LOGOCCI.png',
      alt: 'College of Creative Industry SWU Logo',
      width: 165,
      height: 46,
    },
    { id: 'warashop', src: '/images/warashoplogo.svg', alt: 'Wara Shop 88 Logo', width: 128, height: 44 },
    {
      id: 'realline',
      src: '/images/realline-network.png',
      alt: 'Real Line Network Logo',
      width: 54,
      height: 54,
    },
  ];

  const guarantees = [
    {
      image: '/images/guarantee-code-3d.jpg',
      badge: '100% Code',
      title: 'กรรมสิทธิ์โค้ด 100%',
      subtitle: 'เป็นเจ้าของเต็มสิทธิ์ ไม่มีค่ารายเดือน',
    },
    {
      image: '/images/guarantee-migration-3d.jpg',
      badge: 'Zero Downtime',
      title: 'ย้ายเว็บเก่า SEO ไม่หาย',
      subtitle: 'สลับโดเมนราบรื่น รักษาอันดับ Google',
    },
    {
      image: '/images/guarantee-ads-3d.jpg',
      badge: 'Google Ads',
      title: 'พร้อมยิง Google Ads',
      subtitle: 'ติด GA4, Google Tag & OpenGraph',
    },
    {
      image: '/images/guarantee-shield-3d.jpg',
      badge: 'Support',
      title: 'แบ่งจ่าย ไม่ทิ้งงาน',
      subtitle: 'แบ่งงวดโปร่งใส ดูแลโดยทีมจริง',
    },
  ];

  const handleSelectStep = (idx: number) => {
    setActiveStep(idx);
    trackSalesPageEvent('process_step_select', `STEP_${steps[idx].num}`);
    if (stepScrollRef.current && window.innerWidth < 640) {
      const card = stepScrollRef.current.children[idx] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const handleStepSwipe = () => {
    const el = stepScrollRef.current;
    if (!el) return;
    const firstCard = el.children[0] as HTMLElement | undefined;
    const stepWidth = firstCard ? firstCard.offsetWidth + 14 : el.offsetWidth * 0.78;
    const idx = Math.round(el.scrollLeft / stepWidth);
    const clamped = Math.min(Math.max(idx, 0), steps.length - 1);
    if (clamped !== activeStep) {
      setActiveStep(clamped);
    }
  };

  return (
    <section
      id="process"
      className="relative w-full py-12 sm:py-24 bg-slate-50 border-t border-slate-200/80 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-20">
        {/* PART A: Interactive 3D Crystal 4-Step Process (Swipeable on Mobile, 4-Col Grid on Desktop) */}
        <div>
          <ScrollReveal className="text-center max-w-3xl mx-auto mb-6 sm:mb-10 space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.015em]">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>ขั้นตอนทำงานง่าย ไม่ต้องรู้เรื่องเทคนิค</span>
            </div>

            <h2 className="text-[22px] sm:text-[36px] lg:text-[42px] font-bold text-slate-900 tracking-[0.01em] leading-[1.35]">
              4 ขั้นตอนง่าย ๆ สู่{' '}
              <span className="text-teal-600">เว็บไซต์ธุรกิจพร้อมปิดการขาย</span>
            </h2>

            <p className="text-[13.5px] sm:text-base text-slate-600 tracking-[0.01em] leading-[1.7] sm:leading-[1.8]">
              <span className="sm:hidden">ปัดซ้าย-ขวาหรือแตะแต่ละขั้น เพื่อดูความคืบหน้า</span>
              <span className="hidden sm:inline">ลองคลิกหรือชี้เมาส์ที่แต่ละขั้นตอน เพื่อดูสิ่งที่คุณจะได้รับในแต่ละช่วงเวลา</span>
            </p>
          </ScrollReveal>

          {/* Interactive Live Progress Bar (Auto-syncs with Mobile Swipe!) */}
          <ScrollReveal delayMs={60} className="max-w-3xl mx-auto mb-5 sm:mb-8">
            <div className="rounded-2xl bg-white border border-slate-200 p-3.5 sm:p-4 shadow-sm space-y-2.5 sm:space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-bold text-slate-900 flex items-center gap-2 min-w-0">
                  <span className="px-2 py-0.5 rounded-full bg-teal-600 text-white text-[10.5px] sm:text-[11px] font-bold shrink-0">
                    STEP {steps[activeStep].num}
                  </span>
                  <span className="truncate">{steps[activeStep].title}</span>
                </span>
                <span className="font-bold text-teal-700 shrink-0">
                  {steps[activeStep].progress}%
                </span>
              </div>

              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 via-[#2bccaf] to-[#06C755] transition-all duration-500 ease-out"
                  style={{ width: `${steps[activeStep].progress}%` }}
                />
              </div>

              <div className="flex items-start sm:items-center gap-2 text-[11.5px] sm:text-xs text-slate-600 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  <strong className="text-slate-800">ผลลัพธ์:</strong> {steps[activeStep].deliverable}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Mobile Horizontal Swipe Carousel (< sm) | 2-Col Tablet / 4-Col Desktop Grid */}
          <ScrollReveal>
            <div
              ref={stepScrollRef}
              onScroll={handleStepSwipe}
              className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 overflow-x-auto sm:overflow-visible pb-3 sm:pb-0 snap-x snap-mandatory scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={step.num}
                    className="w-[78vw] sm:w-auto shrink-0 snap-center"
                  >
                    <TiltCard maxTilt={5} className="h-full rounded-3xl">
                      <button
                        type="button"
                        onClick={() => handleSelectStep(idx)}
                        onMouseEnter={() => setActiveStep(idx)}
                        className={`w-full h-full text-left group rounded-3xl bg-white border transition-all duration-300 overflow-hidden flex flex-col cursor-pointer ${
                          isActive
                            ? 'border-teal-500 ring-2 ring-teal-500/20 shadow-lg sm:shadow-xl shadow-teal-900/10'
                            : 'border-slate-200/90 hover:border-teal-400 shadow-sm hover:shadow-xl hover:shadow-slate-200/70'
                        }`}
                      >
                        {/* 3D Crystal Visual Stage */}
                        <div className="relative w-full aspect-[16/10] bg-[#eef7f6] overflow-hidden">
                          <Image
                            src={step.image}
                            alt={step.title}
                            fill
                            loading="lazy"
                            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 340px"
                            className={`object-cover object-center transition-transform duration-500 ${
                              isActive ? 'scale-105' : 'group-hover:scale-105'
                            }`}
                          />

                          <span
                            className={`absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2.5 sm:px-3 py-1 rounded-full text-[10.5px] sm:text-[11px] font-bold tracking-[0.05em] shadow-sm transition-colors ${
                              isActive
                                ? 'bg-teal-600 text-white'
                                : 'bg-slate-900/90 backdrop-blur-md text-white'
                            }`}
                          >
                            STEP {step.num}
                          </span>

                          <span className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-md border border-teal-200/80 text-teal-800 text-[10.5px] sm:text-[11px] font-bold tracking-[0.01em] shadow-sm">
                            {step.time}
                          </span>
                        </div>

                        {/* Crisp Step Content */}
                        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-start space-y-1.5 sm:space-y-2 text-center">
                          <h3
                            className={`text-[15px] sm:text-base font-bold transition-colors tracking-[0.01em] ${
                              isActive ? 'text-teal-700' : 'text-slate-900 group-hover:text-teal-700'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-slate-500 leading-[1.6] sm:leading-[1.65] tracking-[0.01em]">
                            {step.desc}
                          </p>
                        </div>
                      </button>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Mobile Stepper Dots (24x24px WCAG Touch Target) */}
          <div className="flex sm:hidden items-center justify-center gap-1 mt-1.5">
            {steps.map((step, idx) => (
              <button
                key={step.num}
                type="button"
                aria-label={`ขั้นตอนที่ ${idx + 1}`}
                onClick={() => handleSelectStep(idx)}
                className="min-w-[24px] min-h-[24px] px-1 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    activeStep === idx ? 'w-7 bg-teal-700' : 'w-2 bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* PART B: Trusted Organizations & Client Logos + 2x2 Mobile / 4-Col Desktop 3D Guarantees */}
        <div className="space-y-5 sm:space-y-7">
          <ScrollReveal>
            <div className="relative rounded-3xl bg-[#07101c] px-5 py-7 sm:px-10 sm:py-12 text-center shadow-xl shadow-slate-300/60 overflow-hidden">
              <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-[#2bccaf]/15 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-sky-500/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-1.5 sm:space-y-2 mb-6 sm:mb-8">
                <p className="text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#2bccaf]">
                  TRUSTED BY ORGANIZATIONS &amp; BUSINESSES
                </p>
                <h3 className="text-base sm:text-2xl font-bold text-white tracking-[0.01em]">
                  ได้รับความไว้วางใจจากองค์กรและธุรกิจชั้นนำ
                </h3>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 sm:gap-14">
                {clientLogos.map((logo) => (
                  <div
                    key={logo.id}
                    className="flex items-center justify-center opacity-85 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={logo.width}
                      height={logo.height}
                      loading="lazy"
                      className="object-contain max-h-9 sm:max-h-14 w-auto"
                    />
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* 4 Interactive 3D Crystal Guarantee Bento Cards (Sleek 2x2 Grid on Mobile, 4-Col on Desktop!) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {guarantees.map((item, idx) => (
              <ScrollReveal key={idx} delayMs={idx * 70}>
                <TiltCard maxTilt={5} className="h-full rounded-2xl sm:rounded-3xl">
                  <div className="h-full group rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 hover:border-teal-400 shadow-sm hover:shadow-xl hover:shadow-slate-200/70 transition-all duration-300 overflow-hidden flex flex-col">
                    <div className="relative w-full aspect-[16/10] bg-[#eef7f6] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 48vw, (max-width: 1024px) 50vw, 340px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/90 backdrop-blur-md border border-teal-200/70 text-teal-800 text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.02em] shadow-sm">
                        {item.badge}
                      </span>
                    </div>

                    <div className="p-3 sm:p-5 text-center space-y-1">
                      <h4 className="text-[12.5px] sm:text-[15px] font-bold text-slate-900 tracking-[0.01em] group-hover:text-teal-700 transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[10.5px] sm:text-xs text-slate-500 leading-[1.5] sm:leading-[1.6] tracking-[0.01em]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
