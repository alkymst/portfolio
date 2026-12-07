type BookingEvent = 'talk_with_nathan_click' | 'calendly_booking_completed'

declare global {
  interface Window {
    gtag?: (command: 'event', event: BookingEvent) => void
  }
}

export function trackBookingEvent(event: BookingEvent) {
  window.gtag?.('event', event)
}
