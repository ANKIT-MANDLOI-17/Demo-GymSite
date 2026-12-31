import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROGRAMS } from '../data/gymData';
import { CheckIcon, ChevronDownIcon } from './Icons';
import './Programs.css';

export default function Programs({ onEnquire }) {
  const [activeId, setActiveId] = useState(PROGRAMS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(PROGRAMS[0].id);

  const activeProgram = PROGRAMS.find((p) => p.id === activeId) || PROGRAMS[0];

  const handleMobileToggle = (id) => {
    setMobileOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="programs" className="programs surface-chalk">
      <div className="container">
        <div className="programs__header">
          <h2 className="section-title">Training programs</h2>
          <p className="section-lead">
            Six core disciplines coached year-round in structured blocks. Select any track to inspect
            pacing, focus areas, and weekly structure.
          </p>
        </div>

        {/* Desktop Interactive Editorial Index + Stage */}
        <div className="programs__desktop">
          <div
            className="programs__index"
            role="tablist"
            aria-label="Training programs"
            aria-orientation="vertical"
          >
            {PROGRAMS.map((program) => {
              const isSelected = program.id === activeProgram.id;
              return (
                <button
                  key={program.id}
                  id={`tab-${program.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${program.id}`}
                  className={`programs__row ${isSelected ? 'programs__row--active' : ''}`}
                  onClick={() => setActiveId(program.id)}
                  onMouseEnter={() => setActiveId(program.id)}
                  onFocus={() => setActiveId(program.id)}
                >
                  <span className="programs__row-name">{program.name}</span>
                  <span className="programs__row-meta tabular-nums">{program.duration}</span>
                </button>
              );
            })}
          </div>

          <div className="programs__stage">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeProgram.id}
                id={`panel-${activeProgram.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeProgram.id}`}
                className="programs__panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="programs__media">
                  <img
                    src={activeProgram.image}
                    alt={activeProgram.alt}
                    width="960"
                    height="720"
                    loading="lazy"
                    className="programs__img"
                  />
                </div>

                <div className="programs__details">
                  <dl className="programs__specs">
                    <div>
                      <dt>Duration</dt>
                      <dd className="tabular-nums">{activeProgram.duration}</dd>
                    </div>
                    <div>
                      <dt>Schedule</dt>
                      <dd>{activeProgram.cadence}</dd>
                    </div>
                    <div>
                      <dt>Lead coach</dt>
                      <dd>{activeProgram.lead}</dd>
                    </div>
                  </dl>

                  <p className="programs__summary">{activeProgram.summary}</p>

                  <ul className="programs__focus-list">
                    {activeProgram.focus.map((item) => (
                      <li key={item} className="programs__focus-item">
                        <CheckIcon size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="programs__action-row">
                    <a
                      href="#contact"
                      className="btn btn-dark"
                      onClick={() => onEnquire(activeProgram.name)}
                    >
                      Enquire about {activeProgram.name}
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Accessible Accordion */}
        <div className="programs__mobile">
          {PROGRAMS.map((program) => {
            const isOpen = mobileOpenId === program.id;
            return (
              <div key={program.id} className="programs__acc-item">
                <button
                  type="button"
                  className={`programs__acc-trigger ${isOpen ? 'programs__acc-trigger--open' : ''}`}
                  aria-expanded={isOpen}
                  aria-controls={`mobile-panel-${program.id}`}
                  onClick={() => handleMobileToggle(program.id)}
                >
                  <span className="programs__acc-name">{program.name}</span>
                  <span className="programs__acc-right">
                    <span className="programs__row-meta tabular-nums">{program.duration}</span>
                    <ChevronDownIcon size={18} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`mobile-panel-${program.id}`}
                      className="programs__acc-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="programs__acc-inner">
                        <div className="programs__media">
                          <img
                            src={program.image}
                            alt={program.alt}
                            width="960"
                            height="720"
                            loading="lazy"
                            className="programs__img"
                          />
                        </div>
                        <p className="programs__summary">{program.summary}</p>
                        <ul className="programs__focus-list">
                          {program.focus.map((item) => (
                            <li key={item} className="programs__focus-item">
                              <CheckIcon size={16} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          className="btn btn-dark programs__mobile-btn"
                          onClick={() => onEnquire(program.name)}
                        >
                          Enquire about {program.name}
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
