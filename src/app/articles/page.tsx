import Link from 'next/link'
import { getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'
export const metadata = { title: 'Articles' }
export default async function Articles() {
  const articles = await getAllArticles()
  return (
    <section className="frame index-page">
      <p className="eyeline">Articles</p>
      <h1>Loops &amp; Lines.</h1>
      <p className="lede">
        Notes on software, agencies, and building products.
      </p>
      <a className="textlink" href="/feed.xml">
        RSS feed ↗
      </a>
      <div className="article-list">
        {articles.map((a) => (
          <article key={a.slug}>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
            <div>
              <h2>
                <Link href={'/articles/' + a.slug}>{a.title}</Link>
              </h2>
              <p>{a.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
