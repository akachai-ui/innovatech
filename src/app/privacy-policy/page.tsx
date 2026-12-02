import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import SalesNavbar from '@/components/sales-page/SalesNavbar';

export const metadata: Metadata = {
  title: 'นโยบายความเป็นส่วนตัว (Privacy Policy) | InnovaTech Solutions',
  description:
    'นโยบายความเป็นส่วนตัวและการคุ้มครองข้อมูลส่วนบุคคล (PDPA) ของ InnovaTech Solutions (www.innovatechth.com)',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SalesNavbar />

      <main className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับหน้าหลัก</span>
        </Link>

        <article className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="space-y-2 pb-6 border-b border-slate-100">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              <span>PDPA &amp; Google Ads Compliance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-[0.01em]">
              นโยบายความเป็นส่วนตัว (Privacy Policy)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              InnovaTech Solutions (www.innovatechth.com) • ปรับปรุงล่าสุด 2026
            </p>
          </div>

          <section className="space-y-2 text-sm text-slate-600 leading-[1.85] tracking-[0.01em]">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">1. ข้อมูลที่เราเก็บรวบรวม</h2>
            <p>
              เมื่อท่านเข้าชมเว็บไซต์ www.innovatechth.com หรือติดต่อเราผ่านช่องทาง LINE Official Account, โทรศัพท์ หรืออีเมล
              เราอาจเก็บรวบรวมข้อมูลที่จำเป็นต่อการให้คำปรึกษาและประเมินราคาบริการ เช่น ชื่อ-นามสกุล ข้อมูลธุรกิจ ลิงก์เว็บไซต์เดิม
              และช่องทางติดต่อที่ท่านเป็นผู้ให้ไว้โดยสมัครใจ
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-[1.85] tracking-[0.01em]">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">2. การใช้คุกกี้และเครื่องมือวิเคราะห์ (Cookies &amp; Analytics)</h2>
            <p>
              เว็บไซต์นี้ใช้เครื่องมือวิเคราะห์การใช้งานและวัดผลโฆษณา เช่น Google Analytics 4 (GA4) และ Google Ads Conversion Tracking
              เพื่อปรับปรุงประสบการณ์การใช้งานและวัดประสิทธิภาพของแคมเปญโฆษณา โดยไม่เก็บข้อมูลระบุตัวตนที่ละเอียดอ่อนโดยไม่ได้รับความยินยอม
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-[1.85] tracking-[0.01em]">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">3. วัตถุประสงค์และการรักษาความปลอดภัยข้อมูล</h2>
            <p>
              ข้อมูลของท่านจะถูกใช้เพื่อการติดต่อสื่อสาร วางโครงสร้างเว็บไซต์ จัดทำใบเสนอราคา และส่งมอบบริการเท่านั้น
              เราไม่จำหน่ายหรือเปิดเผยข้อมูลส่วนบุคคลของลูกค้าแก่บุคคลภายนอกที่ไม่เกี่ยวข้อง
            </p>
          </section>

          <section className="space-y-2 text-sm text-slate-600 leading-[1.85] tracking-[0.01em]">
            <h2 className="text-base sm:text-lg font-bold text-slate-900">4. ช่องทางติดต่อผู้ดูแลข้อมูล</h2>
            <p>
              หากท่านต้องการสอบถาม แก้ไข หรือขอให้ลบข้อมูลส่วนบุคคล สามารถติดต่อเราได้ที่:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li>ผู้ให้บริการ: InnovaTech Solutions (Bangkok, Thailand)</li>
              <li>LINE Official Account: @innovatech</li>
              <li>โทรศัพท์: 092-479-7666</li>
              <li>อีเมล: akachaiha@gmail.com</li>
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
