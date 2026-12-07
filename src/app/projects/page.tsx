import Link from 'next/link'

const projects = [
  {
    name: 'DDEV & Fruition',
    roles: ['Principal Engineer at DDEV', 'CTO at Fruition'],
    detail:
      'The hosting platform I helped build, the technology Fruition acquired, and what changed for the team running it.',
    href: '/projects/ddev-fruition',
    link: 'Read case study',
  },
  {
    name: 'FluxCTO',
    detail:
      'My fractional CTO practice. I work alongside founders and engineering teams on the decisions behind a release, roadmap, or technology investment.',
    href: 'https://www.fluxcto.com/',
    link: 'Visit FluxCTO',
  },
  {
    name: 'Roots.io',
    detail:
      'Open-source tools for WordPress development, from the local environment to production.',
    href: 'https://roots.io/',
    link: 'Explore Roots',
  },
  {
    name: 'RiotLabs',
    detail:
      'The creative agency I founded to build brands, websites, and apps.',
    href: 'https://riotlabs.com/',
    link: 'Visit RiotLabs',
  },
  {
    name: 'ReviewsCI',
    detail:
      'A project exploring automated GitHub pull request reviews with AI and human feedback.',
  },
  {
    name: 'UptimeOwl',
    detail: 'A simple uptime monitoring service for websites.',
  },
]
export const metadata = { title: 'Projects' }
export default function Projects() {
  return (
    <section className="frame index-page">
      <p className="eyeline">Portfolio</p>
      <h1>Selected projects.</h1>
      <div className="project-grid">
        {projects.map((p) => (
          <article key={p.name}>
            <h2>{p.name}</h2>
            {p.roles && (
              <ul className="project-roles" aria-label="Project roles">
                {p.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            )}
            <p>{p.detail}</p>
            {p.href && (
              <Link className="textlink" href={p.href}>
                {p.link} ↗
              </Link>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
