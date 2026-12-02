'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'innovatech_cookie_consent_v1';

export default function CookieConsentBanner() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        // Small delay so Hero paints instantaneously first (great for LCP/PageSpeed)
        const timer = setTimeout(() => setVisible(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors in private browsing modes
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors
    }

    // Update Google Consent Mode v2 if gtag is loaded
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      const status = choice === 'accepted' ? 'granted' : 'denied';
      window.gtag('consent', 'update', {
        ad_storage: status,
        ad_user_data: status,
        ad_personalization: status,
        analytics_storage: status,
      });
    }

    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="การยินยอมใช้งานคุกกี้"
      className={`fixed z-50 left-3 right-3 md:bottom-6 md:left-6 md:right-auto md:max-w-[390px] ${
        isHome ? 'bottom-[70px]' : 'bottom-3'
      }`}
    >
      <div className="rounded-2xl bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-[0_12px_40px_rgba(15,23,42,0.14)] p-3.5 sm:p-5 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <div className="text-xs sm:text-[13px] font-bold text-slate-900 tracking-[0.01em]">
                เว็บไซต์นี้ใช้คุกกี้ (PDPA)
              </div>
              <p className="text-[11.5px] sm:text-xs text-slate-600 leading-[1.65] tracking-[0.01em]">
                เราใช้คุกกี้เพื่อพัฒนาประสบการณ์ใช้งานและวิเคราะห์การโฆษณา ท่านสามารถอ่านรายละเอียดได้ที่{' '}
                <Link
                  href="/privacy-policy"
                  className="text-teal-700 font-semibold underline underline-offset-2 hover:text-teal-800"
                >
                  นโยบายความเป็นส่วนตัว
                </Link>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChoice('essential')}
            aria-label="ปิดแถบคุกกี้"
            className="w-6 h-6 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs tracking-[0.01em] transition-colors cursor-pointer"
          >
            เฉพาะที่จำเป็น
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="flex-1 py-2.5 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs tracking-[0.01em] shadow-sm shadow-teal-600/20 transition-all cursor-pointer"
          >
            ยอมรับทั้งหมด
          </button>
        </div>
      </div>
    </aside>
  );
}
