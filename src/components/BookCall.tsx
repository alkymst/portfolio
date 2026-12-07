'use client'

import Link from 'next/link'
import { trackBookingEvent } from '@/lib/bookingAnalytics'

export function BookCall() {
  return (
    <Link
      className="book"
      href="/#booking-calendar"
      onClick={() => trackBookingEvent('talk_with_nathan_click')}
    >
      Talk with Nathan <span aria-hidden="true">↗</span>
    </Link>
  )
}
