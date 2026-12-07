import Link from 'next/link'
import { BookCall } from '@/components/BookCall'

export const metadata = { title: 'From DDEV to Fruition’s cloud hosting' }

export default function CaseStudy() {
  return (
    <article className="reading">
      <Link className="eyeline" href="/projects">
        ← Projects
      </Link>
      <h1>From DDEV to Fruition’s cloud hosting.</h1>
      <p className="lede">
        I saw the same platform from two seats. At DDEV, I led the engineers
        building it. At Fruition, I helped decide where it fit.
      </p>
      <h2>The acquisition</h2>
      <p>
        Developers know DDEV for its open-source local development tool. We also
        built a production hosting platform. In 2021 I joined Fruition as CTO
        and helped the company acquire DDEV technology and integrate the hosting
        platform into its existing infrastructure. The local tool stayed open
        source.
      </p>
      <h2>What changed</h2>
      <p>
        We looked at the infrastructure bill alongside the time our team spent
        running it. Together, those costs fell by <strong>over 45%</strong>.
        Both mattered to us because every hour spent managing infrastructure was
        an hour someone had to account for.
      </p>
      <p>
        That work helped lay the foundation for{' '}
        <a href="https://fruition.net/steldris/">Steldris</a>, Fruition’s
        managed web platform, and its{' '}
        <a href="https://fruition.net/ai-platforms/security/">
          managed security services
        </a>
        .
      </p>
      <p>
        <a href="https://www.prnewswire.com/news-releases/fruition-acquires-ddev-301338085.html">
          Read Fruition’s acquisition announcement ↗
        </a>
      </p>
      <div className="closing">
        <h2>Weighing a platform decision?</h2>
        <BookCall />
      </div>
    </article>
  )
}
