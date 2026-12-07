'use client'

import Image from 'next/image'
import { useState } from 'react'

const recommendations = [
  {
    name: 'Brandon Larocque',
    role: 'Former client',
    quote:
      "“I have worked with Nathan and his team on several projects for Access Marketing Company clients. His expertise in web and software development never ceases to impress me, and we've served many satisfied clients through our alignment with his firm.”",
    photo: 'brandon-larocque.jpg',
  },
  {
    name: 'James Darrohn',
    role: 'Former direct report',
    quote:
      '“Nathan is one of the best bosses I have ever had and we continue to write code together even years later.”',
    photo: 'james-darrohn.jpg',
  },
  {
    name: 'Justin Wallace',
    role: 'Former direct report',
    quote:
      '“When it comes to communication, Nathan has an innate talent for breaking down complex concepts into relatable terms.”',
    photo: 'justin-wallace.jpg',
  },
  {
    name: 'Kevin Bridges',
    role: 'Former manager',
    quote:
      '“He has a keen ability to understand business needs and manage expectations through solid facilitation and scrum-based product management strategies.”',
    photo: 'kevin-bridges.jpg',
  },
  {
    name: 'Curtis Cartier',
    role: 'Former direct report',
    quote:
      '“During that time he has pulled me to new heights as a developer and encouraged me to be a more rounded leader and mentor.”',
    photo: null,
  },
]

export function BookingRecommendations() {
  const [index, setIndex] = useState(0)
  const { name, role, quote, photo } = recommendations[index]
  function step(offset: number) {
    setIndex(
      (current) =>
        (current + offset + recommendations.length) % recommendations.length,
    )
  }

  return (
    <section
      className="colleague-quote booking-quote"
      aria-label="Recommendations"
      aria-roledescription="carousel"
    >
      <div className="recommendation-controls">
        <h3 className="eyeline">Recommendations</h3>
        <button
          type="button"
          aria-label="Previous recommendation"
          onClick={() => step(-1)}
        >
          ←
        </button>
        <span>
          {index + 1} / {recommendations.length}
        </span>
        <button
          type="button"
          aria-label="Next recommendation"
          onClick={() => step(1)}
        >
          →
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <figure>
          <blockquote>{quote}</blockquote>
          <figcaption>
            {photo ? (
              <Image
                src={'/photographs/' + photo}
                width={40}
                height={40}
                alt=""
              />
            ) : (
              <span className="recommendation-initials" aria-hidden="true">
                CC
              </span>
            )}
            <span>
              <a
                className="textlink"
                href="https://www.linkedin.com/in/alkymst/details/recommendations/"
              >
                {name}
              </a>
              <small>{role}</small>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
