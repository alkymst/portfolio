const fs = require('node:fs')
const path = require('node:path')
const cheerio = require('cheerio')
const { Feed } = require('feed')

const site =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://nathanielryansmith.com'
const author = { name: 'Nathan Smith', email: 'webalkymst@gmail.com' }
const feed = new Feed({
  title: 'Loops & Lines',
  description: 'Articles by Nathaniel Ryan Smith',
  id: site,
  link: site,
  author,
  copyright: 'Nathaniel Ryan Smith',
  feedLinks: { rss2: new URL('/feed.xml', site).href },
})
const dir = path.join('out', 'articles')
const articles = fs
  .readdirSync(dir)
  .filter((file) => file.endsWith('.html'))
  .map((file) => {
    const $ = cheerio.load(fs.readFileSync(path.join(dir, file), 'utf8'))
    const article = $('article')
    const body = article.find('[data-mdx-content]')
    const url = new URL('/articles/' + path.basename(file, '.html'), site).href
    const title = article.find('h1').text()
    const date = new Date(article.find('time').attr('datetime'))
    if (!title || !body.length || !Number.isFinite(+date))
      throw new Error('Invalid article: ' + file)
    body.find('[href], [src]').each((_, el) => {
      for (const attr of ['src', 'href']) {
        const value = $(el).attr(attr)
        if (value) $(el).attr(attr, new URL(value, url).href)
      }
    })
    return {
      title,
      date,
      link: url,
      id: url,
      content: body.html(),
      author: [author],
    }
  })
if (!articles.length) throw new Error('No articles to publish')
articles.sort((a, b) => b.date - a.date).forEach((item) => feed.addItem(item))
fs.writeFileSync('out/feed.xml', feed.rss2())
