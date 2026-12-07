'use client'

import { trackBookingEvent } from '@/lib/bookingAnalytics'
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

    const bookings = new Set<string>()
    function onCalendarMessage(event: MessageEvent) {
      if (
        event.origin !== embed.origin ||
        event.source !== calendar?.contentWindow
      )
        return

      if (event.data?.event === 'calendly.event_scheduled') {
        const invitee = event.data.payload?.invitee?.uri
        if (typeof invitee === 'string' && invitee && !bookings.has(invitee)) {
          bookings.add(invitee)
          trackBookingEvent('calendly_booking_completed')
        }
        return
      }
      if (event.data?.event !== 'calendly.page_height') return
      const reported = String(event.data.payload?.height)
      if (!/^\d+(?:\.\d+)?(?:px)?$/.test(reported)) return
      const height = Math.ceil(parseFloat(reported))
      if (height >= 100 && calendar) calendar.style.height = height + 'px'
    }

    window.addEventListener('message', onCalendarMessage)
    calendar.src = embed.href
    return () => window.removeEventListener('message', onCalendarMessage)
  }, [bookingUrl])

  return (
    <iframe
      id="booking-calendar"
      ref={frame}
      title="Book a 30-minute call with Nathan Smith"
      loading="lazy"
    />
  )
}
