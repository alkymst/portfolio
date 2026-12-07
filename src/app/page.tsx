import Image from 'next/image'
import Link from 'next/link'
import { BookCall, bookingUrl } from '@/components/Layout'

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
          <p className="eyeline working-top">
            CTO working notes <span>DDEV × Fruition</span>
          </p>
          <h2>Bringing DDEV’s hosting platform to Fruition.</h2>
          <p>
            At DDEV, I led the team building our hosting platform. As Fruition’s
            CTO, I helped integrate it into our cloud infrastructure.
          </p>
          <div className="case-result">
            <strong>Over 45%</strong>
            <span>
              reduction in the combined cost of infrastructure and the team’s
              time managing it.
            </span>
          </div>
          <Link className="card-link" href="/projects/ddev-fruition">
            Read the case study <span aria-hidden="true">↗</span>
          </Link>
        </aside>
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
      <section
        id="about"
        className="home-about"
        aria-labelledby="about-heading"
      >
        <div className="about-portrait">
          <Image
            src="/photographs/nathan.webp"
            alt="Nathan Smith smiling and waving"
            width={540}
            height={540}
          />
        </div>
        <div className="about-story">
          <p className="eyeline">About me</p>
          <h2 id="about-heading">How I work with a team.</h2>
          <p>
            At Webstacks, I helped build our product teams subscription. I
            learned to start with a task the customer needs to finish and walk
            through it with the engineers who built it. Seeing where someone
            gets stuck makes it easier to decide what deserves the team’s time.
          </p>
          <Link className="textlink" href="/about">
            More about me →
          </Link>
          <figure className="agency">
            <figcaption className="eyeline">
              Selected work from my agency years
            </figcaption>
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
          </figure>
        </div>
      </section>
      <section className="home-contact" aria-labelledby="contact-heading">
        <div>
          <p className="eyeline">Contact</p>
          <h2 id="contact-heading">What’s on your team’s desk?</h2>
          <p>
            Bring a release date, an estimate, or a decision you’re weighing. We
            can talk it through on a free 30-minute call.
          </p>
          <BookCall />
        </div>
        <iframe
          title="Book a 30-minute call with Nathan Smith"
          loading="lazy"
          src={bookingUrl + '?embed_type=Inline&hide_gdpr_banner=1'}
        />
      </section>
    </div>
  )
}
