import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_ADVANTAGES, CLUB_METRICS } from '../data/gymData';
import './WhyUs.css';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUs() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const counters = sectionRef.current?.querySelectorAll('[data-counter]') || [];

      if (prefersReduced) {
        counters.forEach((node) => {
          const target = Number(node.dataset.target);
          node.textContent = new Intl.NumberFormat('en-US').format(target);
        });
        return;
      }

      counters.forEach((node) => {
        const target = Number(node.dataset.target);
        const state = { value: 0 };

        gsap.to(state, {
          value: target,
          duration: 1.25,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = new Intl.NumberFormat('en-US').format(Math.round(state.value));
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="why" className="why" ref={sectionRef}>
      <div className="why__main surface-light">
        <div className="container why__grid">
          <figure className="why__figure">
            <img
              src="/images/why-floor.jpg"
              alt="Precision matte-black dumbbells and calibrated barbell plates aligned symmetrically on brushed steel racks"
              width="900"
              height="1200"
              loading="lazy"
              className="why__image"
            />
          </figure>

          <div className="why__content">
            <h2 className="section-title why__title">
              Standards you feel on the first set
            </h2>
            <p className="section-lead">
              Most gyms optimize for sign-up volume. Halden optimizes for the member who shows up
              four mornings a week and expects every bar, coach, and sightline to be ready.
            </p>

            <dl className="why__list">
              {WHY_ADVANTAGES.map((item) => (
                <div key={item.title} className="why__item">
                  <dt className="why__item-title">{item.title}</dt>
                  <dd className="why__item-desc">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="why__metrics surface-cobalt">
        <div className="container why__metrics-grid">
          {CLUB_METRICS.map((metric) => (
            <div key={metric.label} className="why__metric">
              <p className="why__metric-value tabular-nums">
                <span data-counter data-target={metric.value}>
                  {new Intl.NumberFormat('en-US').format(metric.value)}
                </span>
                {metric.suffix && <span className="why__metric-suffix">{metric.suffix}</span>}
              </p>
              <p className="why__metric-label">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
