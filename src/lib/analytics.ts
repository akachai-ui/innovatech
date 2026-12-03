// Analytics & Ad Conversion Tracking helpers (Google Ads, GA4 & Meta Pixel)

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const DEFAULT_GOOGLE_ADS_ID = 'AW-18536620934';
const DEFAULT_GOOGLE_ADS_LABEL = 'CT7KCJ7y1sMdEIbH-YZF';

export const trackContactEvent = (channel: string = 'LINE') => {
  if (typeof window === 'undefined') return;

  const googleAdsId = (process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_GOOGLE_ADS_ID).trim();
  const googleAdsLabel = (
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || DEFAULT_GOOGLE_ADS_LABEL
  ).trim();

  // 1. Google Analytics 4 + Google Ads Conversion (beacon ensures mobile LINE/Phone app switches never drop hits)
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'contact_click', {
      event_category: 'Engagement',
      event_label: channel,
      channel,
      transport_type: 'beacon',
    });

    window.gtag('event', 'generate_lead', {
      currency: 'THB',
      value: 7990,
      method: channel,
      transport_type: 'beacon',
    });

    // Fire dedicated Google Ads Conversion event when AW ID + Conversion Label are configured
    if (googleAdsId && googleAdsLabel) {
      window.gtag('event', 'conversion', {
        send_to: `${googleAdsId}/${googleAdsLabel}`,
        value: 7990,
        currency: 'THB',
        transport_type: 'beacon',
      });
    }
  }

  // 2. Meta Pixel Event (when configured)
  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', {
      content_name: channel,
      status: 'clicked',
    });
    window.fbq('track', 'Lead', {
      value: 7990,
      currency: 'THB',
    });
  }
};

export const trackSalesPageEvent = (eventName: string, label: string) => {
  if (typeof window === 'undefined') return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: 'WebDesign_SalesPage',
      event_label: label,
    });
  }

  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, {
      label,
    });
  }
};
