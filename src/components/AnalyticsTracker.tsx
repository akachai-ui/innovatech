import React from 'react';

const DEFAULT_GA_ID = 'G-VD6HVNVRJC';
const DEFAULT_GOOGLE_ADS_ID = 'AW-18536620934';

export default function AnalyticsTracker() {
  const gaId = (process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_ID).trim();
  const googleAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_GOOGLE_ADS_ID).trim();
  const fbPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID?.trim();

  // Primary Google Tag ID (prefer Google Ads Tag or GA4)
  const primaryGtagId = googleAdsId || gaId;

  const googleTagInitCode = `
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
    (function(){
      var loaded = false;
      function loadGtag(){
        if (loaded) return;
        loaded = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}';
        document.head.appendChild(s);
      }
      ['pointerdown','touchstart','keydown','scroll'].forEach(function(evt){
        window.addEventListener(evt, loadGtag, { once: true, passive: true });
      });
      if (document.readyState === 'complete') {
        setTimeout(loadGtag, 1200);
      } else {
        window.addEventListener('load', function(){ setTimeout(loadGtag, 1200); }, { once: true });
      }
    })();
  `;

  const fbPixelInitCode = fbPixelId
    ? `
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
  `
    : '';

  return (
    <>
      {/* 📈 GOOGLE TAG (Google Ads AW-18536620934 + GA4 G-VD6HVNVRJC) */}
      {primaryGtagId && (
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{ __html: googleTagInitCode }}
        />
      )}

      {/* 🎯 META PIXEL (Optional — loads only when real ID is set) */}
      {fbPixelId && (
        <script
          id="facebook-pixel"
          dangerouslySetInnerHTML={{ __html: fbPixelInitCode }}
        />
      )}
    </>
  );
}
