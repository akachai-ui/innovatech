'use client';

import React from 'react';
import Script from 'next/script';

export default function AnalyticsTracker() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
  const fbPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID?.trim();

  // Primary Google Tag ID (prefer Google Ads Tag or GA4)
  const primaryGtagId = googleAdsId || gaId;

  return (
    <>
      {/* ======================================================== */}
      {/* 📈 GOOGLE TAG (Google Ads AW-XXXX + GA4 G-XXXX) */}
      {/* Loaded afterInteractive so fast ad clicks never miss conversions */}
      {/* ======================================================== */}
      {primaryGtagId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
            strategy="afterInteractive"
          />
          <Script id="google-tag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              try {
                var savedConsent = window.localStorage.getItem('innovatech_cookie_consent_v1');
                if (savedConsent === 'essential') {
                  gtag('consent', 'default', {
                    ad_storage: 'denied',
                    ad_user_data: 'denied',
                    ad_personalization: 'denied',
                    analytics_storage: 'denied'
                  });
                }
              } catch (e) {}
              gtag('js', new Date());
              ${gaId ? `gtag('config', '${gaId}', { page_path: window.location.pathname });` : ''}
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ''}
            `}
          </Script>
        </>
      )}

      {/* ======================================================== */}
      {/* 🎯 META PIXEL (Optional — loads only when real ID is set) */}
      {/* ======================================================== */}
      {fbPixelId && (
        <Script id="facebook-pixel" strategy="afterInteractive">
          {`
            (function(){
              try {
                if (window.localStorage.getItem('innovatech_cookie_consent_v1') === 'essential') return;
              } catch (e) {}
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${fbPixelId}');
              fbq('track', 'PageView');
            })();
          `}
        </Script>
      )}
    </>
  );
}
