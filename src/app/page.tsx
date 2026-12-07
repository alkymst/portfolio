import Image from 'next/image'
import { BookingCalendar } from '@/components/BookingCalendar'
import Link from 'next/link'
import { BookCall, bookingUrl } from '@/components/Layout'

export default function Home() {
  return (
    <div className="frame">
      <section className="hero">
        <div className="intro">
          <p className="eyeline">
            Nathan Smith <span>/</span> Salida, Colorado
          </p>
          <h1>
            Fractional CTO.
            <br />
            <em>Hands-on advisor.</em>
          </h1>
          <p className="lede">
            When a launch date is slipping or an agency estimate is hard to
            judge, I work through it with your engineers. Together we decide
            what can ship, what needs another look, and where to spend the next
            dollar.
          </p>
          <div className="actions">
            <BookCall />
            <Link className="textlink" href="/projects">
              Explore my work →
            </Link>
          </div>
        </div>
        <aside className="working" aria-labelledby="working-title">
          <div className="working-tab eyeline">CTO working notes</div>
          <div className="working-paper">
            <p className="working-source eyeline">DDEV × Fruition</p>
            <h2 id="working-title">What was worth bringing into Fruition?</h2>
            <dl className="working-notes">
              <div>
                <dt className="eyeline">Decision</dt>
                <dd>
                  Integrate DDEV’s production hosting platform into Fruition’s
                  cloud. I led the team that built it at DDEV, then helped bring
                  it over as Fruition’s CTO.
                </dd>
              </div>
              <div>
                <dt className="eyeline">Outcome</dt>
                <dd>
                  <strong>Over 45% lower operating costs</strong>, counting both
                  the infrastructure bill and the team’s time managing it.
                </dd>
              </div>
            </dl>
            <Link className="card-link" href="/projects/ddev-fruition">
              Read the case study <span aria-hidden="true">↗</span>
            </Link>
          </div>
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
        <div className="about-story">
          <p className="eyeline">About me</p>
          <div className="about-portrait">
            <Image
              src="/photographs/nathan.webp"
              alt="Nathan Smith smiling and waving"
              width={540}
              height={540}
            />
          </div>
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
        </div>
        <div className="agency-and-quote">
          <figure className="agency">
            <figcaption>
              <strong>Selected work from my agency years</strong>
            </figcaption>
            <ul className="client-logos">
              <li>
                <Image
                  src="/agency/capital-one.svg"
                  alt="Capital One"
                  width={130}
                  height={45}
                />
              </li>
              <li>
                <Image
                  src="/agency/snowflake.svg"
                  alt="Snowflake via Webstacks"
                  width="610"
                  height="139"
                />
              </li>
              <li>
                <Image
                  src="/agency/skittles.png"
                  alt="Skittles"
                  width={130}
                  height={45}
                />
              </li>
              <li>
                <Image
                  src="/agency/hubspot.svg"
                  alt="HubSpot via Webstacks"
                  width="339"
                  height="96"
                />
              </li>
              <li>
                <Image
                  src="/agency/six-flags.svg"
                  alt="Six Flags"
                  width={130}
                  height={45}
                />
              </li>
              <li>
                <Image
                  src="/agency/calendly.svg"
                  alt="Calendly via Webstacks"
                  width="1581"
                  height="382"
                />
              </li>
            </ul>
            <p>Snowflake, HubSpot, and Calendly via Webstacks.</p>
            <details className="more-clients">
              <summary>
                <span className="client-preview" aria-hidden="true">
                  <Image
                    src="/agency/mckinsey.svg"
                    alt=""
                    width={130}
                    height={45}
                  />
                  <Image src="/agency/cbs.svg" alt="" width={130} height={45} />
                  <Image
                    src="/agency/amtrak.svg"
                    alt=""
                    width={130}
                    height={45}
                  />
                </span>
                <span className="client-reveal-label">More client work</span>
              </summary>
              <ul className="client-logos">
                <li>
                  <Image
                    src="/agency/mckinsey.svg"
                    alt="McKinsey &amp; Company"
                    width={130}
                    height={45}
                  />
                </li>
                <li>
                  <a
                    href="https://newmedia.com/work/cbs-television/"
                    aria-label="CBS Television case study at NEWMEDIA"
                  >
                    <Image
                      src="/agency/cbs.svg"
                      alt="CBS Television"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://newmedia.com/work/amtrak/"
                    aria-label="Amtrak case study at NEWMEDIA"
                  >
                    <Image
                      src="/agency/amtrak.svg"
                      alt="Amtrak"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
                <li>
                  <Image
                    src="/agency/servicetitan.svg"
                    alt="ServiceTitan via Webstacks"
                    width="141"
                    height="33"
                  />
                </li>
                <li>
                  <Image
                    src="/agency/braze.svg"
                    alt="Braze via Webstacks"
                    width="74"
                    height="35"
                  />
                </li>
                <li>
                  <Image
                    src="/agency/redis.svg"
                    alt="Redis via Webstacks"
                    width="85"
                    height="27"
                  />
                </li>
                <li>
                  <Image
                    src="/agency/retool.svg"
                    alt="Retool"
                    width={130}
                    height={45}
                  />
                </li>
                <li>
                  <Image
                    src="/agency/deepgram.svg"
                    alt="Deepgram via Webstacks"
                    width="1430"
                    height="273"
                  />
                </li>
                <li>
                  <a
                    href="https://fruition.net/work/e-470"
                    aria-label="E-470 case study at Fruition"
                  >
                    <Image
                      src="/agency/e470.webp"
                      alt="E-470"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://fruition.net/work/native-campervans"
                    aria-label="Native Campervans case study at Fruition"
                  >
                    <Image
                      src="/agency/native-campervans.png"
                      alt="Native Campervans"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://fruition.net/work/alta-convenience"
                    aria-label="Alta Convenience case study at Fruition"
                  >
                    <Image
                      src="/agency/alta-convenience.png"
                      alt="Alta Convenience"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="https://fruition.net/work/tru-family-dental"
                    aria-label="Tru Family Dental case study at Fruition"
                  >
                    <Image
                      src="/agency/tru-family-dental.png"
                      alt="Tru Family Dental"
                      width={130}
                      height={45}
                    />
                  </a>
                </li>
              </ul>
            </details>
          </figure>
          <figure className="colleague-quote">
            <blockquote>
              “Nathan is one of the best bosses I have ever had and we continue
              to write code together even years later.”
            </blockquote>
            <figcaption>
              <Image
                src="/photographs/james-darrohn.jpg"
                width={40}
                height={40}
                alt=""
              />
              <span>
                <a
                  className="textlink"
                  href="https://www.linkedin.com/in/alkymst/details/recommendations/"
                >
                  James Darrohn
                </a>
                <small>Former direct report</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="home-contact" aria-labelledby="contact-heading">
        <header className="booking-intro">
          <p className="eyeline">Contact</p>
          <h2 id="contact-heading">What’s on your team’s desk?</h2>
          <p>
            Bring a release date, an estimate, or a decision you’re weighing. We
            can talk it through on a free 30-minute call.
          </p>
          <div className="actions">
            <BookCall />
            <a className="textlink" href="/NathanielSmithResume.pdf">
              View my résumé (PDF)
            </a>
          </div>
        </header>
        <BookingCalendar bookingUrl={bookingUrl} />
        <figure className="colleague-quote booking-quote">
          <blockquote>
            “I have worked with Nathan and his team on several projects for
            Access Marketing Company clients. His expertise in web and software
            development never ceases to impress me, and we&apos;ve served many
            satisfied clients through our alignment with his firm.”
          </blockquote>
          <figcaption>
            <Image
              src="/photographs/brandon-larocque.jpg"
              width={40}
              height={40}
              alt=""
            />
            <span>
              <a
                className="textlink"
                href="https://www.linkedin.com/in/alkymst/details/recommendations/"
              >
                Brandon Larocque
              </a>
              <small>Former client</small>
            </span>
          </figcaption>
        </figure>
      </section>
    </div>
  )
}
