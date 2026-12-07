import Link from 'next/link'
import { Prose } from './Prose'
import { type ArticleWithSlug } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

export function ArticleLayout({
  article,
  children,
}: {
  article: ArticleWithSlug
  children: React.ReactNode
}) {
  return (
    <article className="reading">
      <Link className="eyeline" href="/articles">
        ← All articles
      </Link>
      <h1>{article.title}</h1>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <Prose className="article-body" data-mdx-content>
        {children}
      </Prose>
      {article.date === '2023-01-16' && (
        <aside className="archive-note">
          <strong>Archive note · December 6, 2026</strong>
          <p>
            This essay marked Drupal’s 22nd anniversary. Its market comparisons
            reflect the CMS landscape in January 2023.
          </p>
        </aside>
      )}
    </article>
  )
}
