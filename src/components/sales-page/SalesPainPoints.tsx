'use client';

import React, { useState } from 'react';
import { AlertCircle, Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import { trackSalesPageEvent } from '@/lib/analytics';

export default function SalesPainPoints() {
  const [activeTab, setActiveTab] = useState<'new' | 'redesign'>('new');

  const newWebsitePains = [
    {
      title: 'ลูกค้าค้นหาบน Google ไม่เจอแบรนด์คุณ',
      desc: 'พึ่งพาแค่เพจ Facebook หรือ TikTok พอค่าแอดแพงขึ้นหรือโดนปิดกั้นการมองเห็น ยอดขายก็สะดุดทันที',
    },
    {
      title: 'เสียโอกาสปิดลูกค้าองค์กรและลูกค้ากำลังซื้อสูง',
      desc: 'เวลาลูกค้าจะโอนเงินหลักหมื่น-หลักแสน มักเช็กเว็บไซต์บริษัทก่อน ถ้าไม่มีเว็บอาจเลือกคู่แข่งแทน',
    },
    {
      title: 'แอดมินเหนื่อยส่งรูปและตอบคำถามเดิมซ้ำ ๆ',
      desc: 'ไม่มีหน้าศูนย์รวมข้อมูลสินค้า บริการ ผลงาน และช่องทางติดต่อที่เป็นระบบ ทำให้ปิดการขายช้า',
    },
    {
      title: 'ยิงแอดส่งคนเข้าแชทตรง ๆ แต่คัดกรองลูกค้าไม่ได้',
      desc: 'ไม่มี Sales Page ที่อธิบายจุดขายครบถ้วนก่อนทักแชท ทำให้ได้แต่คนทักถามราคาแล้วเงียบ',
    },
  ];

  const redesignPains = [
    {
      title: 'เปิดบนมือถือแล้วเว็บเพี้ยน ตัวหนังสือเล็ก กดยาก',
      desc: 'ลูกค้ากว่า 80% เปิดดูเว็บจากมือถือ ถ้าต้องซูมหรือเลื่อนลำบาก ลูกค้าจะกดปิดภายใน 3 วินาที',
    },
    {
      title: 'เว็บเก่าโหลดช้า ยิงแอดไปก็เสียเงินฟรี',
      desc: 'เว็บที่ใช้โครงสร้างเก่าหรือปลั๊กอินเยอะเกินไปทำให้เปิดช้า ส่งผลให้ค่าโฆษณาแพงขึ้นและอันดับ Google ตก',
    },
    {
      title: 'ดีไซน์เก่าไม่ทันสมัย ลดทอนมูลค่าแบรนด์',
      desc: 'สินค้าและบริการจริงคุณภาพดีมาก แต่หน้าเว็บดูเหมือนเมื่อ 10 ปีที่แล้ว ทำให้ลูกค้าไม่กล้าทักซื้อ',
    },
    {
      title: 'แก้ไขข้อมูลเองไม่ได้ หรือทีมพัฒนาเก่าหายติดต่อไม่ได้',
      desc: 'อยากเปลี่ยนเบอร์โทร โปรโมชัน หรือเพิ่มผลงานใหม่ก็ทำไม่ได้ เว็บค้างอยู่กับที่มานาน',
    },
  ];

  const handleSwitch = (tab: 'new' | 'redesign') => {
    setActiveTab(tab);
    trackSalesPageEvent('pain_point_tab_switch', tab);
  };

  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold mb-3">
            เช็กอาการธุรกิจของคุณ
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
            ธุรกิจของคุณกำลังเสียลูกค้าเพราะปัญหาเหล่านี้อยู่ไหม?
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            ลองดูว่าตอนนี้ธุรกิจของคุณอยู่ในกลุ่มไหน — ไม่ว่าจะเริ่มใหม่หรือปรับโฉมเว็บเก่า เราแก้ให้ตรงจุดได้ทั้งหมด
          </p>
        </div>

        {/* Mobile Tab Switcher (Desktop shows both columns side-by-side) */}
        <div className="flex md:hidden p-1.5 rounded-2xl bg-slate-200/70 mb-6">
          <button
            type="button"
            onClick={() => handleSwitch('new')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'new'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>ยังไม่มีเว็บไซต์</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitch('redesign')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'redesign'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5 text-sky-600" />
            <span>มีเว็บเก่าอยากปรับปรุง</span>
          </button>
        </div>

        {/* 2-Column Pain Point Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Column 1: New Website */}
          <div
            className={`${
              activeTab === 'new' ? 'block' : 'hidden md:block'
            } rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8`}
          >
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100">
              <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-100 text-teal-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-600">
                  กลุ่มที่ 1 • เริ่มต้นสร้างเว็บใหม่
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  ธุรกิจที่ยังไม่มีเว็บไซต์หลัก
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {newWebsitePains.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm sm:text-[15px] font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Redesign Website */}
          <div
            className={`${
              activeTab === 'redesign' ? 'block' : 'hidden md:block'
            } rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8`}
          >
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-slate-100">
              <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                  กลุ่มที่ 2 • ปรับปรุงเว็บเดิม
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  ธุรกิจที่มีเว็บเก่าแต่ยังไม่ทำเงิน
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {redesignPains.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm sm:text-[15px] font-bold text-slate-900">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Solution Bridge Banner */}
        <div className="mt-8 rounded-2xl bg-teal-600 text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md shadow-teal-600/15">
          <div className="text-center sm:text-left">
            <p className="text-sm sm:text-base font-bold">
              ถ้าคุณตรงกับข้อใดข้อหนึ่ง — เว็บไซต์ใหม่ที่ออกแบบถูกหลักการขาย จะช่วยเปลี่ยนคนเข้าชมให้เป็นลูกค้าได้ทันที
            </p>
            <p className="text-xs sm:text-sm text-teal-100 mt-0.5">
              ไม่จำเป็นต้องมีความรู้ด้านเทคนิค ทีมงาน InnovaTech ดูแลให้ครบตั้งแต่วางโครงสร้างจนเปิดใช้งานจริง
            </p>
          </div>
          <a
            href="#comparison"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-teal-700 font-bold text-xs sm:text-sm hover:bg-teal-50 shrink-0 transition-colors"
          >
            <span>ดูความแตกต่าง</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
