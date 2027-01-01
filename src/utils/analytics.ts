declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

const GTM_ID_PATTERN = /^GTM-[A-Z0-9]+$/i;
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

let analyticsInitialized = false;

export function initAnalytics(): void {
  if (analyticsInitialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }

  const gtmId = (import.meta.env.VITE_GTM_ID ?? '').trim();
  const gaId = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();

  window.dataLayer = window.dataLayer || [];

  // Prefer Google Tag Manager when configured (GA4 should be fired inside GTM to avoid duplicate counts)
  if (gtmId && GTM_ID_PATTERN.test(gtmId)) {
    analyticsInitialized = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    if (!document.getElementById('xposts-gtm-script')) {
      const script = document.createElement('script');
      script.id = 'xposts-gtm-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(script);
    }
    return;
  }

  // Fallback to direct GA4 gtag.js if only VITE_GA_MEASUREMENT_ID is set
  if (gaId && GA_ID_PATTERN.test(gaId)) {
    analyticsInitialized = true;
    if (!document.getElementById('xposts-ga4-script')) {
      const script = document.createElement('script');
      script.id = 'xposts-ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(script);
    }

    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
