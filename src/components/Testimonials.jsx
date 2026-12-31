import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TESTIMONIALS } from '../data/gymData';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';
import './Testimonials.css';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') handlePrev();
    if (event.key === 'ArrowRight') handleNext();
  };

  return (
    <section
      id="testimonials"
      className="testimonials surface-chalk"
      onKeyDown={handleKeyDown}
    >
      <div className="container">
        <div className="testimonials__top">
          <h2 className="section-title">Member voices</h2>

          <div className="testimonials__controls">
            <span className="testimonials__counter tabular-nums" aria-live="polite">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={handlePrev}
              aria-label="Previous member review"
            >
              <ArrowLeftIcon size={18} />
            </button>
            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={handleNext}
              aria-label="Next member review"
            >
              <ArrowRightIcon size={18} />
            </button>
          </div>
        </div>

        <div className="testimonials__stage">
          <AnimatePresence mode="wait">
            <motion.figure
              key={current.id}
              className="testimonials__figure"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="testimonials__quote">“{current.quote}”</blockquote>
              <figcaption className="testimonials__attribution">
                <span className="testimonials__name">{current.name}</span>
                <span className="testimonials__detail">{current.detail}</span>
                <span className="testimonials__program">{current.program}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="testimonials__rail" role="tablist" aria-label="Select member review">
          {TESTIMONIALS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`testimonials__tab ${isActive ? 'testimonials__tab--active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className="testimonials__tab-name">{item.name}</span>
                <span className="testimonials__tab-prog">{item.program}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
