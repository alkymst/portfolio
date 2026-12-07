import { Feed } from 'feed'
import { getAllArticles } from '@/lib/articles'

export async function GET() {
  const site =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://nathanielryansmith.com'
  const feed = new Feed({
    title: 'Loops & Lines',
    description: 'Articles by Nathaniel Ryan Smith',
    id: site,
    link: site,
    copyright: 'Nathaniel Ryan Smith',
  })
  for (const article of await getAllArticles()) {
    const url = new URL('/articles/' + article.slug, site).href
    feed.addItem({
      title: article.title,
      description: article.description,
      date: new Date(article.date),
      id: url,
      link: url,
    })
  }
  return new Response(feed.rss2(), {
    headers: { 'Content-Type': 'application/rss+xml' },
  })
}
