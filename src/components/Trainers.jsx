import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TRAINERS } from '../data/gymData';
import { CloseIcon, PlusIcon } from './Icons';
import './Trainers.css';

export default function Trainers({ onTrainWith }) {
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const lastTriggerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!selectedTrainer) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedTrainer(null);
        lastTriggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedTrainer]);

  const handleOpen = (trainer, event) => {
    lastTriggerRef.current = event.currentTarget;
    setSelectedTrainer(trainer);
  };

  const handleClose = () => {
    setSelectedTrainer(null);
    lastTriggerRef.current?.focus();
  };

  const handleEnquireTrainer = (trainer) => {
    setSelectedTrainer(null);
    onTrainWith('Personal Training', `Interested in coaching with ${trainer.name}.`);
  };

  return (
    <section id="trainers" className="trainers surface-dark">
      <div className="container">
        <div className="trainers__header">
          <h2 className="section-title">Coaching team</h2>
          <p className="section-lead">
            Full-time strength specialists who coach on the floor every day. Select any coach to
            read their credentials, philosophy, and weekly availability.
          </p>
        </div>

        <div className="trainers__grid">
          {TRAINERS.map((trainer, index) => (
            <article
              key={trainer.id}
              className={`trainer-card ${index % 2 === 1 ? 'trainer-card--offset' : ''}`}
            >
              <button
                type="button"
                className="trainer-card__trigger"
                onClick={(event) => handleOpen(trainer, event)}
                aria-label={`View coaching profile for ${trainer.name}, ${trainer.role}`}
              >
                <div className="trainer-card__media">
                  <img
                    src={trainer.image}
                    alt={trainer.alt}
                    width="750"
                    height="1000"
                    loading="lazy"
                    className="trainer-card__img"
                  />
                </div>

                <div className="trainer-card__meta">
                  <div className="trainer-card__heading">
                    <h3 className="trainer-card__name">{trainer.name}</h3>
                    <span className="trainer-card__icon" aria-hidden="true">
                      <PlusIcon size={18} />
                    </span>
                  </div>
                  <p className="trainer-card__role">{trainer.role}</p>
                  <p className="trainer-card__specialty">{trainer.specialty}</p>
                  <p className="trainer-card__bio">{trainer.bio}</p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Coach Profile Drawer */}
      <AnimatePresence>
        {selectedTrainer && (
          <motion.div
            className="coach-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="coach-drawer-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handleClose}
          >
            <motion.div
              className="coach-drawer__panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="coach-drawer__top">
                <span className="coach-drawer__top-label">Coaching profile</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="coach-drawer__close"
                  onClick={handleClose}
                  aria-label="Close coaching profile"
                >
                  <CloseIcon size={22} />
                </button>
              </div>

              <div className="coach-drawer__body">
                <div className="coach-drawer__portrait">
                  <img
                    src={selectedTrainer.image}
                    alt={selectedTrainer.alt}
                    width="750"
                    height="1000"
                    className="coach-drawer__img"
                  />
                </div>

                <div className="coach-drawer__info">
                  <h3 id="coach-drawer-title" className="coach-drawer__name">
                    {selectedTrainer.name}
                  </h3>
                  <p className="coach-drawer__role">
                    {selectedTrainer.role} — {selectedTrainer.specialty}
                  </p>

                  <blockquote className="coach-drawer__quote">
                    “{selectedTrainer.philosophy}”
                  </blockquote>

                  <p className="coach-drawer__bio">{selectedTrainer.bio}</p>

                  <div className="coach-drawer__section">
                    <h4 className="coach-drawer__subhead">Credentials</h4>
                    <ul className="coach-drawer__creds">
                      {selectedTrainer.credentials.map((cred) => (
                        <li key={cred}>{cred}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="coach-drawer__section">
                    <h4 className="coach-drawer__subhead">Floor availability</h4>
                    <p className="coach-drawer__hours tabular-nums">
                      {selectedTrainer.availability}
                    </p>
                  </div>
                </div>
              </div>

              <div className="coach-drawer__footer">
                <a
                  href="#contact"
                  className="btn btn-primary coach-drawer__cta"
                  onClick={() => handleEnquireTrainer(selectedTrainer)}
                >
                  Train with {selectedTrainer.firstName}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
