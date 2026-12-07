import Image from 'next/image'
import Link from 'next/link'
import { BookCall } from '@/components/BookCall'
export const metadata = { title: 'About' }

export default function About() {
  return (
    <div className="frame bio">
      <div>
        <p className="eyeline">About</p>
        <h1>I’m Nathan Smith.</h1>
        <p className="lede">
          I’m a fractional CTO, engineer, and founder based in Salida, Colorado.
          I’ve been building things online since 2001.
        </p>
        <p>
          I got my start running ecommerce sites. At Net-Results, I worked on
          design and front-end development, then ran the agency team that became
          Blue Riot Labs. I later led technology at NewMedia, worked on DDEV’s
          hosting platform, and joined Fruition as CTO.
        </p>
        <p>
          At Webstacks, I helped build the product teams subscription. Today,
          through <a href="https://www.fluxcto.com/">FluxCTO</a>, I work with
          founders and engineers on delivery, technical priorities, and the
          decisions that keep a team moving.
        </p>
        <p>
          I also DJ through{' '}
          <a href="https://gigawtt.io/">Gigawatt Productions</a>.
        </p>
        <div className="actions">
          <BookCall />
          <a href="/NathanielSmithResume.pdf">My résumé ↗</a>
        </div>
        <div className="actions small-links">
          <a href="https://www.linkedin.com/in/alkymst/">LinkedIn</a>
          <a href="https://github.com/alkymst">GitHub</a>
          <a href="https://instagram.com/alkymst">Instagram</a>
          <Link href="/uses">Tools I use</Link>
        </div>
      </div>
      <Image
        src="/photographs/portrait.webp"
        alt="Nathan wearing a sun hat and sunglasses"
        width={600}
        height={700}
      />
    </div>
  )
}
