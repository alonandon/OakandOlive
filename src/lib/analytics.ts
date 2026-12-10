// Small GA4 helpers. gtag() is defined by DeferredAnalytics on mount and
// queues into dataLayer, so events sent before gtag.js has downloaded are
// still delivered once it loads.

type Gtag = (...args: unknown[]) => void

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const gtag = (window as unknown as { gtag?: Gtag }).gtag
  if (typeof gtag === 'function') {
    gtag('event', name, { transport_type: 'beacon', ...params })
  }
}

// Maps a link's href to the GA4 event it should send, or null for links we
// don't track as conversions.
export function conversionEventFor(href: string): string | null {
  const h = href.trim().toLowerCase()
  if (h.startsWith('tel:')) return 'phone_call_click'
  if (h.startsWith('mailto:')) return 'email_click'
  if (h.includes('practice.chirotouch.com')) return 'book_appointment_click'
  if (
    h.includes('maps.google.') ||
    h.includes('google.com/maps') ||
    h.includes('goo.gl/maps') ||
    h.includes('maps.app.goo.gl')
  ) {
    return 'get_directions_click'
  }
  return null
}

// One delegated listener for the whole site: catches every phone, email,
// booking and directions link, including ones added in future pages/posts.
export function handleConversionClick(e: MouseEvent) {
  const target = e.target as Element | null
  const link = target?.closest?.('a[href]') as HTMLAnchorElement | null
  if (!link) return
  const href = link.getAttribute('href') || ''
  const name = conversionEventFor(href)
  if (!name) return
  trackEvent(name, {
    link_url: href,
    link_text: (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
    page_path: window.location.pathname,
  })
}
