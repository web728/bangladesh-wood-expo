
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

type Props = {
  dates: string;
  venue: string;
  countdownTarget: string;
};

export default function ExpoCountdown({
  dates,
  venue,
  countdownTarget,
}: Props) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(countdownTarget).getTime();

    if (!Number.isFinite(target)) return;

    const updateCountdown = () => {
      const diff = Math.max(0, target - Date.now());

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, [countdownTarget]);

  const items = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <section className="cd on-dark" aria-labelledby="cd-title">
      <div className="container">
        <div className="cd__inner">
          <div className="cd__copy">
            <p className="eyebrow">Next edition</p>

            <h2 id="cd-title" className="h-lg cd__title">
              Dhaka’s wood industry <em>meets here.</em>
            </h2>

            <p className="cd__meta">
              <span>{dates}</span>
              <span>{venue}</span>
            </p>

            <Link
              className="btn btn--copper"
              href="/visitor-registration"
            >
              Register for updates
              <Icon name="arrow" className="arrow" />
            </Link>
          </div>

          <div className="cd__timer">
            {items.map((item) => (
              <div className="cd__unit" key={item.label}>
                <span className="cd__number">
                  {String(item.value).padStart(2, '0')}
                </span>

                <span className="cd__label">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
