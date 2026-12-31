import { useState } from 'react';
import { MEMBERSHIP_PLANS } from '../data/gymData';
import { CheckIcon } from './Icons';
import './Membership.css';

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function Membership({ onSelectPlan }) {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="membership" className="membership surface-light">
      <div className="container">
        <div className="membership__header">
          <div className="membership__header-copy">
            <h2 className="section-title">Membership</h2>
            <p className="section-lead">
              Three transparent tiers with zero initiation traps or long-term lock-ins. Pause for
              travel or switch tiers anytime.
            </p>
          </div>

          <div
            className="membership__toggle"
            role="group"
            aria-label="Billing cycle"
          >
            <button
              type="button"
              className={`membership__toggle-btn ${
                billing === 'monthly' ? 'membership__toggle-btn--active' : ''
              }`}
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`membership__toggle-btn ${
                billing === 'annual' ? 'membership__toggle-btn--active' : ''
              }`}
              aria-pressed={billing === 'annual'}
              onClick={() => setBilling('annual')}
            >
              Annual (save 16%)
            </button>
          </div>
        </div>

        <div className="membership__grid">
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
            const annualSavings = (plan.monthlyPrice - plan.annualPrice) * 12;

            return (
              <article
                key={plan.id}
                className={`plan ${plan.recommended ? 'plan--recommended' : ''}`}
              >
                <div className="plan__top">
                  <div className="plan__title-row">
                    <h3 className="plan__name">{plan.name}</h3>
                    {plan.recommended && (
                      <span className="plan__badge">Recommended</span>
                    )}
                  </div>
                  <p className="plan__summary">{plan.summary}</p>
                </div>

                <div className="plan__price-block">
                  <div className="plan__price-row tabular-nums">
                    <span className="plan__price">{currencyFormatter.format(price)}</span>
                    <span className="plan__period">/ month</span>
                  </div>
                  <p className="plan__billing-note tabular-nums">
                    {billing === 'annual'
                      ? `Billed annually — saves ${currencyFormatter.format(annualSavings)} a year`
                      : 'Flexible month-to-month billing'}
                  </p>
                </div>

                <ul className="plan__features">
                  {plan.features.map((feature) => (
                    <li key={feature} className="plan__feature">
                      <CheckIcon size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="plan__footer">
                  <a
                    href="#contact"
                    className={`btn plan__cta ${
                      plan.recommended ? 'btn-primary' : 'btn-outline-dark'
                    }`}
                    onClick={() =>
                      onSelectPlan(
                        `${plan.name} Membership`,
                        `Enquiring about the ${plan.name} plan (${billing} billing at ${currencyFormatter.format(
                          price
                        )}/month).`
                      )
                    }
                  >
                    {plan.cta}
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="membership__disclaimer">
          Illustrative pricing shown for demonstration purposes only — no payment or live enrollment
          occurs on this site.
        </p>
      </div>
    </section>
  );
}
