import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FESTIVAL_STATS } from '../data/festivalData';
import './Overview.css';

function AnimatedCounter({ value, prefix = '', suffix = '', formatIndian = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    const rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  const formatted = formatIndian
    ? display.toLocaleString('en-IN')
    : display.toLocaleString('en-US');

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function Overview() {
  return (
    <section id="overview" className="overview">
      <div className="container">
        <div className="overview__header">
          <div className="eyebrow">Festival Overview</div>
          <h2 className="overview__title">Built for a 3-day campus festival.</h2>
        </div>

        <div className="overview__grid">
          {FESTIVAL_STATS.map((stat) => (
            <article
              key={stat.id}
              className={`stat-card stat-card--${stat.accent} ${
                stat.id === 'budget' ? 'stat-card--wide' : ''
              }`}
            >
              <div className="stat-card__value">
                <AnimatedCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  formatIndian={stat.formatIndian}
                />
              </div>
              <h3 className="stat-card__label">{stat.label}</h3>
              <p className="stat-card__detail">{stat.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
