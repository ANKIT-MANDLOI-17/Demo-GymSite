import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_LINKS, CLUB_INFO } from '../data/gymData';
import { HaldenMark, MenuIcon, CloseIcon } from './Icons';
import './Navbar.css';

export default function Navbar({ activeSection, onJoinClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleMobileJoin = () => {
    setMenuOpen(false);
    onJoinClick('Trial Pass (7-Day Introduction)');
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${CLUB_INFO.fullName} — back to top`}
          >
            <HaldenMark size={26} />
            <span className="navbar__wordmark" translate="no">
              Halden
            </span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a
              href="#contact"
              className="btn btn-primary navbar__cta"
              onClick={() => onJoinClick('Trial Pass (7-Day Introduction)')}
            >
              Join Now
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="mobile-drawer__panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mobile-drawer__top">
                <a
                  href="#home"
                  className="navbar__brand"
                  onClick={handleLinkClick}
                  aria-label="Halden home"
                >
                  <HaldenMark size={26} />
                  <span className="navbar__wordmark" translate="no">
                    Halden
                  </span>
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="navbar__menu-btn"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="Close navigation menu"
                >
                  <CloseIcon size={24} />
                </button>
              </div>

              <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
                <ul className="mobile-drawer__list">
                  {NAV_LINKS.map((link, index) => (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.05 + index * 0.035,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={`#${link.id}`}
                        className={`mobile-drawer__link ${
                          activeSection === link.id ? 'mobile-drawer__link--active' : ''
                        }`}
                        onClick={handleLinkClick}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-drawer__footer">
                <a
                  href="#contact"
                  className="btn btn-primary mobile-drawer__cta"
                  onClick={handleMobileJoin}
                >
                  Claim Trial Pass
                </a>
                <p className="mobile-drawer__meta tabular-nums">
                  {CLUB_INFO.addressLine1}, {CLUB_INFO.addressLine2}
                  <br />
                  {CLUB_INFO.phone}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
