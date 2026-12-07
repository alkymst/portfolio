import Script from 'next/script'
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
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {measurementId && /^G-[A-Z0-9]+$/.test(measurementId) && (
          <Script id="portfolio-analytics" strategy="afterInteractive">
            {`if (['nathanielryansmith.com', 'www.nathanielryansmith.com'].includes(location.hostname)) {
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${measurementId}');
              var tag = document.createElement('script');
              tag.async = true;
              tag.src = 'https://www.googletagmanager.com/gtag/js?id=${measurementId}';
              document.head.appendChild(tag);
            }`}
          </Script>
        )}
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  )
}
