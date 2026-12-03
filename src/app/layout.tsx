import type { Metadata, Viewport } from 'next';
import './globals.css';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import CookieConsentBanner from '@/components/sales-page/CookieConsentBanner';

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.innovatechth.com'),
  alternates: {
    canonical: '/',
  },
  title: 'รับทำเว็บไซต์ธุรกิจ & ปรับปรุงเว็บเก่า | ฟรี! ประเมินราคาและวางโครงสร้างใน 24 ชม. | InnovaTech',
  description: 'บริการรับทำเว็บไซต์ธุรกิจ Custom 100% สำหรับ SME & องค์กร และบริการปรับโฉมเว็บไซต์เก่าให้โหลดไว รองรับมือถือ & SEO 100% ส่งมอบ Source Code ครบ ทัก LINE ประเมินราคาและวางโครงสร้างฟรีภายใน 24 ชม.',
  keywords: [
    'รับทำเว็บไซต์ธุรกิจ',
    'รับทำเว็บไซต์บริษัท',
    'ปรับปรุงเว็บไซต์เก่า',
    'รีโนเวทเว็บไซต์',
    'รับทำ Sale Page',
    'ออกแบบเว็บไซต์ SME',
    'รับทำเว็บไซต์',
    'InnovaTech Solutions'
  ],
  authors: [{ name: 'InnovaTech Solutions Team' }],
  creator: 'InnovaTech Solutions',
  publisher: 'InnovaTech Solutions',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    url: 'https://www.innovatechth.com',
    siteName: 'InnovaTech Solutions',
    title: 'รับทำเว็บไซต์ธุรกิจ & ปรับปรุงเว็บเก่า | ฟรี! ประเมินราคาและวางโครงสร้างใน 24 ชม.',
    description: 'เปลี่ยนเว็บไซต์ธุรกิจให้เป็นพนักงานขาย 24 ชม. ออกแบบ Custom 100% รองรับมือถือ โหลดไว พร้อมยิงแอดและติด Google ทัก LINE รับแผนเบื้องต้นฟรี',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'InnovaTech Solutions - รับทำเว็บไซต์ธุรกิจและปรับปรุงเว็บไซต์เก่า',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'รับทำเว็บไซต์ธุรกิจ & ปรับปรุงเว็บเก่า | InnovaTech Solutions',
    description: 'สร้างเว็บไซต์ธุรกิจใหม่ & รีโนเวทเว็บเก่าให้โหลดไว รองรับมือถือ 100% ทัก LINE ประเมินราคา + วางโครงสร้างฟรีใน 24 ชม.',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap"
        />
        <script
          id="async-google-fonts"
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap';document.head.appendChild(l);})();`,
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600;700&display=swap"
          />
        </noscript>
        {/* Analytics & Google Ads Tag (GA4 + AW-18536620934) */}
        <AnalyticsTracker />
      </head>
      <body className="antialiased min-h-screen bg-white text-slate-900 selection:bg-teal-200 selection:text-slate-950">
        {/* Main Page Content */}
        {children}

        {/* Non-Intrusive PDPA Cookie Consent Banner */}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
