import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_FACTS } from '../data/gymData';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onJoinClick }) {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero__reveal-line', {
        yPercent: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      })
        .from(
          '.hero__primary-frame',
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power4.inOut',
            clearProps: 'clipPath',
          },
          '-=0.55'
        )
        .from(
          '.hero__inset-frame',
          {
            y: 34,
            opacity: 0,
            duration: 0.7,
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        )
        .from(
          '.hero__fact',
          {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.07,
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        );

      // Subtle architectural parallax on scroll
      gsap.to('.hero__primary-img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero__inset-frame', {
        yPercent: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  return (
    <section id="home" className="hero surface-dark" ref={heroRef}>
      <div className="container hero__layout">
        <div className="hero__copy">
          <div className="hero__headline-group">
            <h1 className="hero__title">
              <span className="hero__reveal-line">Built for</span>
              <span className="hero__reveal-line">heavier mornings</span>
            </h1>
            <p className="hero__lead hero__reveal-line">
              A daylight strength and conditioning club in Chicago’s West Loop. Calibrated steel platforms,
              accredited coaches on the floor, and a hard cap of sixty-four members per hour.
            </p>
          </div>

          <div className="hero__actions hero__reveal-line">
            <a
              href="#contact"
              className="btn btn-primary hero__btn"
              onClick={() => onJoinClick('Trial Pass (7-Day Introduction)')}
            >
              Book a Trial Pass
            </a>
            <a href="#programs" className="btn-text hero__secondary">
              Explore Programs
            </a>
          </div>

          <dl className="hero__facts" aria-label="Club snapshot">
            {HERO_FACTS.map((item) => (
              <div key={item.label} className="hero__fact">
                <dt className="hero__fact-label">{item.label}</dt>
                <dd className="hero__fact-value tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__media">
          <figure className="hero__primary-frame">
            <img
              src="/images/hero-main.jpg"
              alt="Athlete setting up an Olympic barbell deadlift on a sunlit oak platform inside Halden Athletic Club"
              width="960"
              height="1200"
              className="hero__primary-img"
              fetchPriority="high"
            />
          </figure>

          <figure className="hero__inset-frame">
            <img
              src="/images/hero-inset.jpg"
              alt="Chalk-dusted hands gripping a knurled brushed steel barbell sleeve"
              width="640"
              height="480"
              className="hero__inset-img"
              fetchPriority="high"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
