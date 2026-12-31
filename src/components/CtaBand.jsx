import './CtaBand.css';

export default function CtaBand({ onClaimTrial }) {
  return (
    <section id="cta" className="cta-band surface-cobalt">
      <div className="container cta-band__grid">
        <div className="cta-band__copy">
          <h2 className="cta-band__title">
            Your first week starts on the platform
          </h2>
          <p className="cta-band__lead">
            Book a guided walk-through and seven-day floor pass. Meet a coach, test the daylight
            racks at your usual hour, and decide with zero sales pressure.
          </p>
          <div className="cta-band__actions">
            <a
              href="#contact"
              className="btn btn-chalk cta-band__btn"
              onClick={() => onClaimTrial('Trial Pass (7-Day Introduction)')}
            >
              Claim a Trial Pass
            </a>
            <a href="#membership" className="btn btn-outline-cobalt">
              Compare Memberships
            </a>
          </div>
        </div>

        <figure className="cta-band__media">
          <img
            src="/images/cta-detail.jpg"
            alt="Minimalist matte cobalt-blue and black calibrated Olympic bumper plates beside a chrome barbell collar on sunlit concrete"
            width="750"
            height="1000"
            className="cta-band__img"
          />
        </figure>
      </div>
    </section>
  );
}
