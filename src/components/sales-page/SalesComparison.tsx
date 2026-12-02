import React from 'react';
import { Check, X, ShieldCheck } from 'lucide-react';

export default function SalesComparison() {
  const rows = [
    {
      topic: 'ความเร็วในการเปิดเว็บ',
      oldWay: 'โหลดช้า 4–8 วินาที ภาพใหญ่ไม่บีบอัด คนกดออกก่อนเห็นเนื้อหา',
      innovaWay: 'โครงสร้าง Next.js สมัยใหม่ + บีบอัดภาพ AVIF/WebP โหลดไวระดับเสี้ยววินาที',
    },
    {
      topic: 'การแสดงผลบนมือถือ',
      oldWay: 'ตัวหนังสือเล็ก จัดหน้าเพี้ยน ปุ่มกดยากบนสมาร์ทโฟน',
      innovaWay: 'ออกแบบ Mobile-First 100% ปุ่มทัก LINE กดง่ายพอดีนิ้วโป้งทุกหน้าจอ',
    },
    {
      topic: 'ดีไซน์และความน่าเชื่อถือ',
      oldWay: 'ใช้เทมเพลตสำเร็จรูปหน้าตาซ้ำคู่แข่ง ปรับแต่งให้เข้ากับแบรนด์ยาก',
      innovaWay: 'Custom Design 100% วางลำดับการเล่าเรื่องแบบ Sales Funnel เพื่อปิดการขาย',
    },
    {
      topic: 'ความพร้อมด้าน SEO & ยิงแอด',
      oldWay: 'แชร์ลิงก์ใน LINE/FB ไม่มีรูปพรีวิว ไม่ได้ติดตัววัดผลโฆษณา',
      innovaWay: 'พร้อมโครงสร้าง SEO, OpenGraph สวยงาม และติด GA4 + Facebook Pixel ครบ',
    },
    {
      topic: 'กรรมสิทธิ์และค่าใช้จ่ายระยะยาว',
      oldWay: 'ผูกมัดแพลตฟอร์มเช่ารายเดือน เลิกจ่ายเว็บหาย ย้ายไปไหนไม่ได้',
      innovaWay: 'ส่งมอบ Full Source Code เป็นกรรมสิทธิ์ลูกค้า 100% ต่อยอดได้ไม่จำกัด',
    },
  ];

  return (
    <section id="comparison" className="py-14 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold mb-3">
            ทำไมต้องทำกับ InnovaTech
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
            เปรียบเทียบให้เห็นชัด: เว็บทั่วไป vs เว็บธุรกิจจาก InnovaTech
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            เราไม่ได้แค่ทำเว็บให้ &ldquo;มี&rdquo; แต่เราสร้างเว็บให้ &ldquo;ขายได้จริง&rdquo; และคุ้มค่ากับงบโฆษณาทุกบาท
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-lg shadow-slate-200/50 bg-white">
          {/* Desktop Header */}
          <div className="hidden md:grid md:grid-cols-12 bg-slate-900 text-white text-sm font-bold">
            <div className="col-span-3 px-6 py-4">หัวข้อเปรียบเทียบ</div>
            <div className="col-span-4 px-6 py-4 text-slate-300 border-l border-slate-800">
              เว็บสำเร็จรูป / เว็บเก่าทั่วไป
            </div>
            <div className="col-span-5 px-6 py-4 text-[#2bccaf] border-l border-slate-800 bg-teal-950/40">
              เว็บไซต์ธุรกิจโดย InnovaTech
            </div>
          </div>

          <div className="divide-y divide-slate-200">
            {rows.map((row, idx) => (
              <div key={idx} className="grid grid-cols-1 md:grid-cols-12">
                {/* Topic */}
                <div className="md:col-span-3 px-5 sm:px-6 py-3.5 md:py-5 bg-slate-50 md:bg-white font-bold text-slate-900 text-sm flex items-center">
                  {row.topic}
                </div>

                {/* Old Way */}
                <div className="md:col-span-4 px-5 sm:px-6 py-3.5 md:py-5 md:border-l border-slate-200 flex items-start gap-2.5 text-xs sm:text-sm text-slate-500">
                  <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <span className="md:hidden block text-[11px] font-bold text-slate-400 mb-0.5">
                      เว็บทั่วไป / เว็บเก่า:
                    </span>
                    {row.oldWay}
                  </div>
                </div>

                {/* InnovaTech Way */}
                <div className="md:col-span-5 px-5 sm:px-6 py-3.5 md:py-5 md:border-l border-slate-200 bg-teal-50/40 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 font-medium">
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <div>
                    <span className="md:hidden block text-[11px] font-bold text-teal-700 mb-0.5">
                      InnovaTech Solutions:
                    </span>
                    {row.innovaWay}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Reassurance for Existing Website Redesign Clients */}
        <div className="mt-6 rounded-2xl bg-sky-50 border border-sky-200 p-4 sm:p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              พิเศษสำหรับลูกค้าที่มีเว็บเก่าอยู่แล้ว: ย้ายมาปรับโฉมใหม่ โดเมนเดิม &amp; อันดับ Google ไม่หาย
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
              ทีมงานช่วยดูแลการย้ายข้อมูล ตั้งค่า URL Redirect และเชื่อมโดเมนเดิมให้ต่อเนื่องแบบไร้รอยต่อ เว็บไม่ล่มและไม่เสียฐานลูกค้าเก่าที่ค้นเจอจาก Google
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
