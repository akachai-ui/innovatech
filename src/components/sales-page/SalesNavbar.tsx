'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Phone } from 'lucide-react';
import { trackContactEvent } from '@/lib/analytics';
import LineLogoIcon from './LineLogoIcon';

const LINE_URL = 'https://lin.ee/h4oaM2D';

export default function SalesNavbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = ['pricing', 'portfolio', 'process', 'faq'];

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 16);

      if (!isHome) {
        setActiveSection('');
        return;
      }

      // Active section spy
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 120) {
            current = id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const sectionHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  const navLinkClass = (id: string, responsive: string) =>
    `${responsive} items-center px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
      activeSection === id
        ? 'text-teal-800 bg-teal-50 ring-1 ring-teal-200'
        : 'text-slate-600 hover:text-teal-700 hover:bg-slate-100'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg border-b border-slate-200/90 shadow-[0_4px_24px_rgba(15,23,42,0.06)]'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/70'
      }`}
    >
      {/* Top Conversion Offer Strip */}
      <div className="bg-slate-900 text-white px-3 py-1.5 text-center text-[11px] sm:text-xs font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 sm:gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#2bccaf] shrink-0 animate-pulse" />
          <span className="sm:hidden">
            <span className="font-bold text-[#2bccaf]">ฟรี!</span> วางโครงสร้างเว็บใน 24 ชม. • โปร ฿7,990
          </span>
          <span className="hidden sm:inline truncate">
            <span className="font-bold text-[#2bccaf]">ฟรี!</span> ประเมินราคา + วางโครงสร้างเว็บไซต์เบื้องต้นทาง LINE ภายใน 24 ชม.
          </span>
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactEvent('WebDesign_TopBar_LINE')}
            className="hidden sm:inline-flex items-center font-bold text-[#2bccaf] hover:text-white underline underline-offset-2 ml-1 shrink-0 transition-colors"
          >
            รับสิทธิ์ฟรี →
          </a>
        </div>
      </div>

      {/* Main Clean Corporate Navbar */}
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Identity */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-slate-200 shadow-sm p-1 flex items-center justify-center group-hover:border-teal-400 group-hover:scale-105 transition-all duration-200">
            <Image
              src="/logo.png"
              alt="InnovaTech Solutions Logo"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>
          <div className="leading-tight">
            <span className="text-[15px] sm:text-lg font-black tracking-tight text-slate-900 block">
              INNOVA<span className="text-teal-600">TECH</span>
            </span>
            <span className="block text-[8.5px] sm:text-[9px] uppercase tracking-wider text-slate-500 font-semibold">
              Business Web Studio
            </span>
          </div>
        </Link>

        {/* Right Actions with Active Section Spy */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <Link href={sectionHref('portfolio')} className={navLinkClass('portfolio', 'hidden md:inline-flex')}>
            ผลงานจริง
          </Link>

          <Link href={sectionHref('process')} className={navLinkClass('process', 'hidden lg:inline-flex')}>
            ขั้นตอนทำงาน
          </Link>

          <Link href={sectionHref('faq')} className={navLinkClass('faq', 'hidden xl:inline-flex')}>
            คำถามที่พบบ่อย
          </Link>

          <Link
            href={sectionHref('pricing')}
            className={`hidden sm:inline-flex items-center px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
              activeSection === 'pricing'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200/80'
            }`}
          >
            ราคาเดียว 7,990.-
          </Link>

          <a
            href="tel:0924797666"
            onClick={() => trackContactEvent('WebDesign_Nav_Phone')}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-slate-700 hover:text-teal-700 hover:bg-slate-100 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-teal-600" />
            <span>092-479-7666</span>
          </a>

          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactEvent('WebDesign_Nav_LINE')}
            className="cta-shimmer inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#06C755] hover:bg-[#05b34c] text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/35 hover:scale-[1.03] active:scale-95 transition-all"
          >
            <LineLogoIcon className="w-5 h-5" />
            <span>ประเมินราคาฟรี</span>
          </a>
        </div>
      </div>

      {/* Live Reading Scroll Progress Bar */}
      <div className="h-[2.5px] w-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-500 via-[#2bccaf] to-[#06C755] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </header>
  );
}
