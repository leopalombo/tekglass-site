declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined
const WHATSAPP_CONVERSION_LABEL = import.meta.env
  .VITE_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL as string | undefined

function pushGtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(args)
}

export function installGoogleTag() {
  if (!GOOGLE_ADS_ID || document.querySelector(`script[data-google-ads-id="${GOOGLE_ADS_ID}"]`)) {
    return
  }

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || pushGtag

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_ADS_ID)}`
  script.dataset.googleAdsId = GOOGLE_ADS_ID
  document.head.appendChild(script)

  window.gtag('js', new Date())
  window.gtag('config', GOOGLE_ADS_ID)
}

export function trackWhatsAppConversion(source: string) {
  const pagePath = window.location.pathname

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'whatsapp_click',
    page_path: pagePath,
    source,
  })

  if (!GOOGLE_ADS_ID || !WHATSAPP_CONVERSION_LABEL) {
    return
  }

  window.gtag?.('event', 'conversion', {
    send_to: `${GOOGLE_ADS_ID}/${WHATSAPP_CONVERSION_LABEL}`,
    event_category: 'lead',
    event_label: source,
    page_path: pagePath,
  })
}
