import Image from 'next/image'
import Link from 'next/link'
import { BookCall } from '@/components/Layout'

const brands = [
  ['Capital One', 'capital-one.svg'],
  ['Snowflake', 'snowflake.svg'],
  ['Skittles', 'skittles.png'],
  ['HubSpot', 'hubspot.svg'],
  ['Six Flags', 'six-flags.svg'],
  ['Calendly', 'calendly.svg'],
]

export default function Home() {
  return (
    <div className="frame">
      <section className="hero">
        <div className="intro">
          <p className="eyeline">
            Nathan Smith <span>/</span> Salida, Colorado
          </p>
          <h1>
            Hands-on CTO.
            <br />
            <em>Trusted advisor.</em>
          </h1>
          <p className="lede">
            I help founders and engineering teams decide what to build, what to
            fix, and where to spend their next dollar.
          </p>
          <div className="actions">
            <BookCall />
            <Link className="textlink" href="/projects">
              Explore my work →
            </Link>
          </div>
        </div>
        <aside className="working">
          <div className="working-top">
            <span className="eyeline">CTO working notes</span>
            <Image
              priority
              src="/photographs/nathan.webp"
              alt="Nathan Smith waving"
              width={180}
              height={180}
            />
          </div>
          <p className="card-kicker">DDEV × Fruition</p>
          <h2>What was worth bringing over?</h2>
          <p>
            At Fruition, I helped bring DDEV’s hosting technology into our cloud
            platform. We cut the combined cost of infrastructure and the time
            spent managing it by over 45%.
          </p>
          <Link className="card-link" href="/projects/ddev-fruition">
            Read the case study <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </section>
      <section className="agency">
        <h2 className="eyeline">Selected work from my agency years</h2>
        <ul>
          {brands.map(([name, file]) => (
            <li key={name}>
              <Image
                src={'/agency/' + file}
                width={130}
                height={45}
                alt={name}
              />
            </li>
          ))}
        </ul>
        <p>Snowflake, HubSpot, and Calendly via Webstacks.</p>
      </section>
      <section className="photos" aria-label="Portfolio photo collection">
        {[
          'A view from the cockpit',
          'An audience facing a stage',
          'A desk and monitor',
          'Mountains above the clouds',
          'A figure beside a canyon wall',
        ].map((alt, i) => (
          <Image
            key={alt}
            src={'/photographs/field' + (i + 1) + '.webp'}
            alt={alt}
            width={350}
            height={230}
          />
        ))}
      </section>
    </div>
  )
}
