import Link from 'next/link'
import { Header } from './Header'

export const bookingUrl = 'https://calendly.com/alkymst/30min'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">{children}</main>
      <footer className="site-footer frame">
        <Link className="signature" href="/">
          Nathaniel Ryan Smith
        </Link>
        <nav aria-label="Footer">
          <Link href="/contact">Contact</Link>
          <a href="/NathanielSmithResume.pdf">Résumé</a>
          <a href="/feed.xml">RSS</a>
          <a href="https://github.com/alkymst">GitHub</a>
        </nav>
      </footer>
    </>
  )
}
