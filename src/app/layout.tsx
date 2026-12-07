import { type Metadata } from 'next'
import { Providers } from './providers'
import { Layout } from '@/components/Layout'
import '@/styles/tailwind.css'
import '@/styles/portfolio.css'

export const metadata: Metadata = {
  title: {
    template: '%s · Nathaniel Ryan Smith',
    default: 'Nathaniel Ryan Smith · Fractional CTO & advisor',
  },
  description:
    'Hands-on technology leadership for founders and engineering teams. Selected work and writing by Nathaniel Ryan Smith.',
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  )
}
