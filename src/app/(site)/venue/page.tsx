
import Link from 'next/link';
import Icon from '@/components/Icon';
import {
  PageHero,
  SectionHead,
  CtaBand,
} from '@/components/blocks';

import { pageMeta } from '@/lib/seo';
import { event } from '@/lib/site';
import heroImg from '@/assets/bangladesh-2026/registration.webp';

export const metadata = pageMeta({
  title: 'Plan Your Visit | Bangladesh Wood International Expo 2027',
  description:
    'Plan your visit to Bangladesh Wood International Expo, 11–13 November 2027 at ICCB Exhibition Hall in Dhaka, Bangladesh.',
  path: '/venue',
});

const mapLocation =
  'International Convention City Bashundhara, Dhaka, Bangladesh';

const mapEmbedUrl =
  `https://maps.google.com/maps?q=${encodeURIComponent(mapLocation)}&t=m&z=15&output=embed`;

const directionsUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapLocation)}`;

export default function Venue() {
  return (
    <>
      {/* ================= HERO ================= */}

      <PageHero
        seed={131}
        eyebrow="Plan your visit"
        title={
          <>
            See you at <em>ICCB, Dhaka.</em>
          </>
        }
        lead={`${event.datesLabel} at ${event.venue.full}.`}
        crumbs={[
          {
            name: 'Plan your visit',
            path: '/venue',
          },
        ]}
        image={heroImg}
      >
        <Link
          className="btn btn--copper"
          href="/visitor-registration"
        >
          Register for updates
          <Icon name="arrow" className="arrow" />
        </Link>
      </PageHero>


      {/* ============ VISITOR INFORMATION ============ */}

      <section
        className="section vp-info"
        aria-labelledby="venue-info-title"
      >
        <div className="container">

          <SectionHead
            center
            id="venue-info-title"
            eyebrow="Visitor information"
            title={
              <>
                Everything you <em>need to know.</em>
              </>
            }
            lead="All the essential information to plan your visit to Bangladesh Wood International Expo 2027."
          />

          <div className="vp-info__grid">

            {/* Exhibition Dates */}

            <article className="vp-card">
              <div className="vp-card__icon">
                <Icon name="calendar" />
              </div>

              <p className="vp-card__label">
                Exhibition dates
              </p>

              <h3 className="vp-card__title">
                {event.datesLabel}
              </h3>

              <p className="vp-card__text">
                Three days of business, innovation and
                industry connections.
              </p>
            </article>


            {/* Exhibition Venue */}

            <article className="vp-card">
              <div className="vp-card__icon">
                <Icon name="pin" />
              </div>

              <p className="vp-card__label">
                Exhibition venue
              </p>

              <h3 className="vp-card__title">
                {event.venue.name}
              </h3>

              <p className="vp-card__text">
                {event.venue.city}, {event.venue.country}
              </p>

              <a
                href="#venue-map"
                className="vp-card__link"
              >
                View venue location
                <Icon name="arrow" />
              </a>
            </article>


            {/* Show Timings */}

            <article className="vp-card">
              <div className="vp-card__icon">
                <Icon name="clock" />
              </div>

              <p className="vp-card__label">
                Show timings
              </p>

              <h3 className="vp-card__title">
                To be announced
              </h3>

              <p className="vp-card__text">
                Official exhibition opening hours will
                be announced closer to the event.
              </p>
            </article>

          </div>
        </div>
      </section>


      {/* ============ VENUE & GOOGLE MAP ============ */}

      <section
        id="venue-map"
        className="section vp-location"
        aria-labelledby="venue-map-title"
      >
        <div className="container">

          <SectionHead
            center
            id="venue-map-title"
            eyebrow="Venue & location"
            title={
              <>
                Find your way <em>to ICCB.</em>
              </>
            }
            lead="Explore the exhibition venue and get directions to International Convention City Bashundhara, Dhaka."
          />

          <div className="vp-map-card">

            {/* Venue Details */}

            <div className="vp-map-card__header">

              <div className="vp-map-card__identity">

                <div className="vp-map-card__icon">
                  <Icon name="pin" />
                </div>

                <div className="vp-map-card__address">

                  <p className="vp-map-card__label">
                    Exhibition venue
                  </p>

                  <h3 className="vp-map-card__title">
                    {event.venue.name}
                  </h3>

                  <p className="vp-map-card__text">
                    {event.venue.full}
                  </p>

                </div>
              </div>

              <a
                className="btn btn--copper vp-map-card__directions"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions
                <Icon
                  name="arrow-up-right"
                  className="arrow"
                />
              </a>

            </div>


            {/* Interactive Google Map */}

            <div className="vp-map-card__map">

              <iframe
                src={mapEmbedUrl}
                title="Google Maps - International Convention City Bashundhara, Dhaka"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>


            {/* Map Footer */}

            <div className="vp-map-card__footer">

              <div className="vp-map-card__footer-item">
                <Icon name="calendar" />

                <span>{event.datesLabel}</span>
              </div>

              <div className="vp-map-card__footer-item">
                <Icon name="pin" />

                <span>
                  {event.venue.city}, {event.venue.country}
                </span>
              </div>

              <a
                href={event.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="vp-map-card__external"
              >
                Open in Google Maps
                <Icon name="arrow-up-right" />
              </a>

            </div>

          </div>
        </div>
      </section>


      {/* ============ TRAVEL INFORMATION ============ */}

      <section
        className="section vp-travel"
        aria-labelledby="venue-travel-title"
      >
        <div className="container">

          <div className="vp-travel__grid">

            <div className="vp-travel__content">

              <SectionHead
                id="venue-travel-title"
                eyebrow="Travel information"
                title={
                  <>
                    Your journey <em>starts here.</em>
                  </>
                }
                lead="Plan ahead for a smooth and convenient visit to Bangladesh Wood International Expo."
              />

              <p className="vp-travel__description">
                Airport, road, public transport, hotel and
                accessibility guidance will be added when
                the organiser releases the official travel
                advisory.
              </p>

              <Link
                href="/visitor-registration"
                className="btn btn--copper"
              >
                Register for travel updates
                <Icon name="arrow" className="arrow" />
              </Link>

            </div>


            {/* Travel Advisory Card */}

            <aside className="vp-travel__notice">

              <div className="vp-travel__notice-icon">
                <Icon name="calendar" />
              </div>

              <p className="vp-card__label">
                Visitor advisory
              </p>

              <h3>
                Travel details coming soon.
              </h3>

              <p className="vp-travel__notice-text">
                Official transport, accommodation and
                venue access information will be shared
                closer to the exhibition.
              </p>

              <div className="vp-travel__notice-divider" />

              <div className="vp-travel__status">
                <span className="vp-travel__status-dot" />
                Awaiting official announcement
              </div>

            </aside>

          </div>
        </div>
      </section>


      {/* ================= CTA ================= */}

      <CtaBand
        countdown={false}
        title={
          <>
            Plan with <em>confidence.</em>
          </>
        }
        lead="Register interest to receive visitor-registration, programme and travel updates."
        primary={{
          href: '/visitor-registration',
          label: 'Register for updates',
        }}
        secondary={{
          href: '/faq',
          label: 'Visitor FAQ',
        }}
      />

    </>
  );
}
