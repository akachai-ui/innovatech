import React from 'react';
import SalesNavbar from '@/components/sales-page/SalesNavbar';
import SalesHero from '@/components/sales-page/SalesHero';
import SalesPackages from '@/components/sales-page/SalesPackages';
import SalesPortfolio from '@/components/sales-page/SalesPortfolio';
import SalesProcessAndTrust from '@/components/sales-page/SalesProcessAndTrust';
import SalesFaqAndFinalCta from '@/components/sales-page/SalesFaqAndFinalCta';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      name: 'InnovaTech Solutions',
      url: 'https://www.innovatechth.com',
      logo: 'https://www.innovatechth.com/logo.png',
      image: 'https://www.innovatechth.com/images/og-image.jpg',
      telephone: '+66-92-479-7666',
      email: 'akachaiha@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bangkok',
        addressCountry: 'TH',
      },
      priceRange: '฿7,990',
      description:
        'บริการรับทำเว็บไซต์ธุรกิจ Custom 100% สำหรับ SME & องค์กร และบริการปรับปรุงรีโนเวทเว็บไซต์เก่าให้โหลดไว รองรับมือถือ & SEO พร้อมยิง Google Ads ราคาเดียวจบ 7,990 บาท',
      offers: {
        '@type': 'Offer',
        name: 'All-in-One Business Website (สร้างเว็บใหม่ / รีโนเวทเว็บเก่า)',
        price: '7990',
        priceCurrency: 'THB',
        availability: 'https://schema.org/InStock',
        url: 'https://www.innovatechth.com/#pricing',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ราคาโปรโมชัน 7,990 บาท รวมอะไรบ้าง มีค่าใช้จ่ายแอบแฝงไหม?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ราคา 7,990 บาท (จากปกติ 14,990 บาท) รวมออกแบบ Custom 100% เฉพาะแบรนด์คุณ รองรับมือถือและ SEO ติดตั้งแท็กวัดผล Google Ads / GA4 เชื่อมปุ่ม LINE OA และส่งมอบ Full Source Code เป็นกรรมสิทธิ์ลูกค้า 100% ไม่มีค่าเช่ารายเดือนแอบแฝง',
          },
        },
        {
          '@type': 'Question',
          name: 'ใช้เวลาทำเว็บไซต์กี่วันเสร็จ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ส่งมอบไวภายใน 7–14 วัน หลังจากสรุปข้อมูลและยืนยันดีไซน์เรียบร้อยแล้ว',
          },
        },
        {
          '@type': 'Question',
          name: 'มีเว็บไซต์เก่าอยู่แล้ว ถ้าให้รีโนเวทใหม่ โดเมนเดิมและอันดับ Google จะหายไหม?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ไม่หาย ทีมงานสร้างเว็บใหม่บนเซิร์ฟเวอร์ทดสอบจนเสร็จสมบูรณ์แล้วจึงสลับโดเมนพร้อมตั้ง Redirect รักษาอันดับ SEO เดิมอย่างต่อเนื่อง',
          },
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-teal-200 selection:text-slate-950">
      {/* Structured Data (JSON-LD) for Google Search & Google Ads Relevance */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <SalesNavbar />

      {/* Main Content: Complete 6-Section Light Corporate Business Website Sales Page */}
      <main>
        <SalesHero />
        <SalesPackages />
        <SalesPortfolio />
        <SalesProcessAndTrust />
        <SalesFaqAndFinalCta />
      </main>
    </div>
  );
}
