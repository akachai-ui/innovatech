'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { trackContactEvent, trackSalesPageEvent } from '@/lib/analytics';
import LineLogoIcon from './LineLogoIcon';
import { ScrollReveal, TiltCard } from './ScrollReveal';

const LINE_URL = 'https://lin.ee/h4oaM2D';

type CategoryFilter = 'all' | 'service' | 'b2b' | 'clinic_estate' | 'ecommerce';

export default function SalesPortfolio() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const projects = [
    {
      id: 1,
      cat: 'service' as CategoryFilter,
      cover: true,
      industry: 'รถเช่า VIP & ท่องเที่ยวพรีเมียม',
      title: 'SURI VIP — Private Transfer',
      desc: 'เว็บไซต์บริการรถเช่าพร้อมคนขับระดับ VIP รับ-ส่งสนามบินและเหมารถทั่วไทย โทนดำ-ทอง รองรับ 2 ภาษา (TH/EN) พร้อมแผนที่เส้นทางและจองรถทันที',
      highlights: ['ดีไซน์ Luxury ดำ-ทอง', 'รองรับ 2 ภาษา TH/EN', 'จองรถ & แผนที่ทั่วไทย'],
      image: '/images/surivip.jpg',
      link: 'https://www.suri-vip.com',
    },
    {
      id: 2,
      cat: 'b2b' as CategoryFilter,
      cover: true,
      industry: 'ธุรกิจค้าส่ง B2B & โรงงานอาหาร',
      title: 'บริษัท เทพสุวรรณ เทรดดิ้ง จำกัด',
      desc: 'เว็บไซต์องค์กรและแคตตาล็อกสินค้าค้าส่ง B2B ชิ้นส่วนไก่สด-แช่แข็ง และน้ำมันไก่เจียวแท้ 100% มาตรฐานอุตสาหกรรม พร้อมระบบขอใบเสนอราคา (RFQ)',
      highlights: ['เว็บองค์กร B2B มืออาชีพ', 'แคตตาล็อกสินค้า 3D', 'ระบบขอใบเสนอราคาส่ง'],
      image: '/images/thepsuwan.jpg',
      link: 'https://thepsuwan.vercel.app/',
    },
    {
      id: 3,
      cat: 'clinic_estate' as CategoryFilter,
      cover: false,
      industry: 'คลินิก & ธุรกิจสุขภาพ',
      title: 'Smile Clinic Bangkok',
      desc: 'เว็บไซต์คลินิกทันตกรรมสมัยใหม่ แสดงบริการชัดเจน น่าเชื่อถือ พร้อมระบบนัดหมายออนไลน์ที่ใช้งานง่ายบนมือถือ',
      highlights: ['ภาพลักษณ์คลินิกพรีเมียม', 'ระบบจองคิวนัดหมาย', 'พร้อมยิงแอด Google Ads'],
      image: '/images/dental.png',
      link: 'https://smile-clinic-bangkok.vercel.app/',
    },
    {
      id: 4,
      cat: 'clinic_estate' as CategoryFilter,
      cover: false,
      industry: 'อสังหาริมทรัพย์ & โครงการ',
      title: 'SiamEstate Luxury Real Estate',
      desc: 'แพลตฟอร์มค้นหาและนำเสนออสังหาริมทรัพย์ระดับลักชัวรี แสดงข้อมูลโครงการครบถ้วนและนัดชมได้ทันที',
      highlights: ['ดีไซน์หรูหราเพิ่มมูลค่า', 'ระบบคัดกรองโครงการ', 'เน้นปิด Lead กำลังซื้อสูง'],
      image: '/images/SiamEstate.png',
      link: 'https://siamestate.vercel.app/',
    },
    {
      id: 5,
      cat: 'ecommerce' as CategoryFilter,
      cover: false,
      industry: 'ร้านค้าออนไลน์ & แบรนด์สินค้า',
      title: 'Wara Shop 88 E-Commerce',
      desc: 'ระบบร้านค้าออนไลน์เต็มรูปแบบ จัดการสต็อกสินค้า และระบบสั่งซื้อที่ลื่นไหลบนสมาร์ทโฟน 100%',
      highlights: ['สั่งซื้อง่ายบนมือถือ', 'จัดการสินค้าเป็นระบบ', 'โหลดไวไม่เสียโอกาสขาย'],
      image: '/images/wara.png',
      link: 'https://warashop88-79470.web.app/',
    },
    {
      id: 6,
      cat: 'b2b' as CategoryFilter,
      cover: false,
      industry: 'ระบบองค์กร & Web Application',
      title: 'HR Matrix Attendance System',
      desc: 'ระบบลงเวลาทำงาน บันทึกเวลาเข้า-ออก และจัดการข้อมูลพนักงานออนไลน์แบบเรียลไทม์สำหรับองค์กร',
      highlights: ['Custom Web App 100%', 'รายงานผลแบบเรียลไทม์', 'ลดงานเอกสารฝ่ายบุคคล'],
      image: '/images/repon.png',
      link: 'https://hrmocup.web.app/',
    },
  ];

  const filterTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: `ทั้งหมด (${projects.length})` },
    { id: 'service', label: 'VIP & บริการ' },
    { id: 'b2b', label: 'B2B & องค์กร' },
    { id: 'clinic_estate', label: 'คลินิก & อสังหาฯ' },
    { id: 'ecommerce', label: 'E-Commerce' },
  ];

  const visibleProjects = filter === 'all' ? projects : projects.filter((p) => p.cat === filter);

  const handleFilterChange = (next: CategoryFilter) => {
    setFilter(next);
    setActiveIdx(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    trackSalesPageEvent('portfolio_filter', next);
  };

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.children[0] as HTMLElement | undefined;
    const stepWidth = firstCard ? firstCard.offsetWidth + 16 : el.offsetWidth * 0.82;
    const idx = Math.round(el.scrollLeft / stepWidth);
    setActiveIdx(Math.min(Math.max(idx, 0), visibleProjects.length - 1));
  };

  const scrollToCard = (idx: number) => {
    setActiveIdx(idx);
    if (!scrollRef.current) return;
    const card = scrollRef.current.children[idx] as HTMLElement | undefined;
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section id="portfolio" className="relative w-full py-12 sm:py-24 bg-white scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5 mb-6 sm:mb-10">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[11.5px] sm:text-[13px] font-semibold tracking-[0.015em]">
              <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>ผลงานจริง กดเปิดทดลองใช้งานได้ทุกโปรเจกต์</span>
            </div>

            <h2 className="text-[22px] sm:text-[36px] lg:text-[42px] font-bold text-slate-900 tracking-[0.01em] leading-[1.35]">
              พิสูจน์คุณภาพงานจริงที่{' '}
              <span className="text-teal-600">ลูกค้าเปิดใช้งานอยู่จริง</span>
            </h2>

            <p className="text-[13.5px] sm:text-base text-slate-600 tracking-[0.01em] leading-[1.7] sm:leading-[1.8]">
              ไม่ใช่แค่ภาพกราฟิกโชว์ — คลิกเปิดดูเว็บจริง เช็กความเร็ว และการแสดงผลบนมือถือได้ทันที
            </p>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold tracking-[0.01em]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Demos ({visibleProjects.length} ตัวอย่าง)</span>
            </span>
            <span className="text-xs font-bold text-teal-700 md:hidden">
              ปัดซ้าย-ขวา →
            </span>
          </div>
        </ScrollReveal>

        {/* Interactive Industry Filter Pills */}
        <ScrollReveal delayMs={60} className="mb-6 sm:mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5" style={{ scrollbarWidth: 'none' }}>
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white shadow-md scale-[1.02]'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mobile Horizontal Swipe (< md) | Symmetrical 2x3 Tablet / 3x2 Desktop Grid with 3D TiltCards */}
        <ScrollReveal>
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {visibleProjects.map((item) => (
              <div
                key={`${filter}-${item.id}`}
                className="w-[82vw] sm:w-[400px] md:w-auto shrink-0 snap-center"
              >
                <TiltCard maxTilt={4} className="h-full rounded-3xl">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSalesPageEvent('portfolio_demo_click', item.title)}
                    className="h-full group rounded-3xl bg-white border border-slate-200/90 hover:border-teal-400 shadow-sm hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-300 overflow-hidden flex flex-col justify-between"
                  >
                    {/* Mockup Showcase Stage */}
                    <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-[#0b1322] via-[#111d30] to-[#0a1924] p-3 flex items-center justify-center overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 460px"
                        className={`${
                          item.cover ? 'object-cover' : 'object-contain p-3'
                        } group-hover:scale-[1.06] transition-transform duration-500`}
                      />

                      {/* Top-Left Industry Tag */}
                      <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 px-2.5 sm:px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-[10.5px] sm:text-[11px] font-bold shadow-sm tracking-[0.01em]">
                        {item.industry}
                      </div>

                      {/* Top-Right Live Action Pill */}
                      <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-teal-600 text-white text-[10.5px] sm:text-[11px] font-bold shadow-md group-hover:bg-[#06C755] group-hover:scale-105 transition-all tracking-[0.01em]">
                        <span>ดูเว็บจริง</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-3.5 sm:space-y-4">
                      <div className="space-y-1.5">
                        <h3 className="text-[15px] sm:text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors tracking-[0.01em] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-[13.5px] text-slate-600 leading-[1.65] sm:leading-[1.7] tracking-[0.01em]">
                          {item.desc}
                        </p>
                      </div>

                      {/* Highlights Bar */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                        {item.highlights.map((tag, hIdx) => (
                          <span
                            key={hIdx}
                            className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.01em]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-teal-600 shrink-0" />
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                </TiltCard>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Clickable Mobile Pagination Dots (24x24px WCAG Touch Target) */}
        {visibleProjects.length > 1 && (
          <div className="flex md:hidden items-center justify-center gap-1 mt-2">
            {visibleProjects.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`ดูผลงานที่ ${idx + 1}`}
                onClick={() => scrollToCard(idx)}
                className="min-w-[24px] min-h-[24px] px-1 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    activeIdx === idx ? 'w-7 bg-teal-700' : 'w-2 bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
        )}

        {/* Section Bottom Conversion Bar */}
        <ScrollReveal delayMs={100}>
          <div className="mt-9 sm:mt-14 rounded-3xl bg-slate-50 border border-slate-200 p-5 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5 hover:border-teal-300 transition-colors">
            <div className="text-center md:text-left space-y-1">
              <h3 className="text-base sm:text-xl font-bold text-slate-900 tracking-[0.01em]">
                อยากได้เว็บไซต์คุณภาพระดับนี้ ในราคาเดียว ฿7,990?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 tracking-[0.01em] leading-relaxed">
                ส่งประเภทธุรกิจหรือลิงก์เว็บเก่ามาทาง LINE ทีมงานวางโครงสร้างให้ดูก่อนฟรีภายใน 24 ชม.
              </p>
            </div>

            <a
              href={LINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContactEvent('WebDesign_Portfolio_LINE')}
              className="cta-shimmer w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-sm sm:text-[15px] tracking-[0.015em] shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all shrink-0"
            >
              <LineLogoIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>ทัก LINE วางโครงสร้างฟรี</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
