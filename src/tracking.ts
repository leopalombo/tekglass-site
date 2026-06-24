declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

const GOOGLE_ANALYTICS_ID =
  (import.meta.env.VITE_GOOGLE_ANALYTICS_ID as string | undefined) || 'G-WMLCSL5E1Z'
const GOOGLE_ADS_ID = import.meta.env.VITE_GOOGLE_ADS_ID as string | undefined
const WHATSAPP_CONVERSION_LABEL = import.meta.env
  .VITE_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL as string | undefined

function pushGtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(args)
}

export function installGoogleTag() {
  const tagIds = [GOOGLE_ANALYTICS_ID, GOOGLE_ADS_ID].filter(Boolean) as string[]
  const primaryTagId = tagIds[0]

  if (!primaryTagId) {
    return
  }

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || pushGtag

  const existingScript = document.querySelector(
    `script[src*="googletagmanager.com/gtag/js?id=${primaryTagId}"]`,
  )

  if (!existingScript) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`
    script.dataset.googleTagId = primaryTagId
    document.head.appendChild(script)
  }

  window.gtag('js', new Date())
  tagIds.forEach((tagId) => window.gtag?.('config', tagId))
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
