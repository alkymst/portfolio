'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'

export function Header() {
  const path = usePathname()
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className="mast frame">
      <Link className="signature" href="/">
        Nathaniel Ryan Smith<span className="signature-dot">.</span>
      </Link>
      <nav aria-label="Main">
        {['Projects', 'Articles', 'About'].map((label) => {
          const href = '/' + label.toLowerCase()
          return (
            <Link
              key={href}
              href={href}
              aria-current={path?.startsWith(href) ? 'page' : undefined}
            >
              {label}
            </Link>
          )
        })}
        <button
          className="theme-switch"
          aria-label="Toggle color theme"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        >
          ◐
        </button>
      </nav>
    </header>
  )
}
