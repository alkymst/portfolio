import { BookCall } from '@/components/BookCall'
export const metadata = { title: 'Contact' }
export default function Contact() {
  return (
    <section className="reading">
      <p className="eyeline">Contact</p>
      <h1>Talk through a technical decision.</h1>
      <p className="lede">
        Bring a release date, an estimate, or a decision your engineers are
        weighing. Book a free 30-minute call with me.
      </p>
      <BookCall />
    </section>
  )
}
