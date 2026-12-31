import { ABOUT_PILLARS } from '../data/gymData';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about surface-light">
      <div className="container about__grid">
        <div className="about__content">
          <h2 className="section-title about__title">
            A training hall built for quiet consistency
          </h2>

          <div className="about__narrative">
            <p>
              Halden opened inside a former 1928 print foundry on Halsted Street with one clear rule:
              strip away everything that gets between a person and a focused hour of training. No neon
              mirrors, no crowded machine circuits, no pushy sales scripts at the front desk.
            </p>
            <p>
              Every decision — from north-facing daylight windows and acoustic concrete baffles to
              calibrated steel bars and unhurried platform spacing — exists so strength work feels
              sustainable for decades, not just a January resolution.
            </p>
          </div>

          <dl className="about__pillars">
            {ABOUT_PILLARS.map((pillar) => (
              <div key={pillar.title} className="about__pillar">
                <dt className="about__pillar-title">{pillar.title}</dt>
                <dd className="about__pillar-detail">{pillar.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="about__figure">
          <div className="about__image-wrap">
            <img
              src="/images/about-interior.jpg"
              alt="Sunlit interior of Halden Athletic Club showing raw concrete columns, oak lifting platforms, matte-black power racks, and a cobalt sprint turf lane"
              width="900"
              height="1200"
              loading="lazy"
              className="about__image"
            />
          </div>
          <figcaption className="about__caption">
            West Loop loft floorplate — twelve oak platforms beside the 30-meter cobalt turf lane.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
