'use client'

import { useEffect, useRef } from 'react'

export function BookingCalendar({ bookingUrl }: { bookingUrl: string }) {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const calendar = frame.current
    if (!calendar) return

    const embed = new URL(bookingUrl)
    embed.searchParams.set('embed_domain', window.location.hostname)
    embed.searchParams.set('embed_type', 'Inline')
    embed.searchParams.set('hide_gdpr_banner', '1')

    function resize(event: MessageEvent) {
      if (
        event.origin !== embed.origin ||
        event.source !== calendar?.contentWindow ||
        event.data?.event !== 'calendly.page_height'
      )
        return

      const reported = String(event.data.payload?.height)
      if (!/^\d+(?:\.\d+)?(?:px)?$/.test(reported)) return
      const height = Math.ceil(parseFloat(reported))
      if (height >= 100 && calendar) calendar.style.height = height + 'px'
    }

    window.addEventListener('message', resize)
    calendar.src = embed.href
    return () => window.removeEventListener('message', resize)
  }, [bookingUrl])

  return (
    <iframe
      ref={frame}
      title="Book a 30-minute call with Nathan Smith"
      loading="lazy"
    />
  )
}
