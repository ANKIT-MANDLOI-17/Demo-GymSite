import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import WhyUs from './components/WhyUs';
import Trainers from './components/Trainers';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import CtaBand from './components/CtaBand';
import ContactFooter from './components/ContactFooter';
import { NAV_LINKS } from './data/gymData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedInterest, setSelectedInterest] = useState('');
  const [selectedNote, setSelectedNote] = useState('');

  // Synchronize Lenis smooth scroll with GSAP ScrollTrigger (skip on reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  // Track active nav section via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handlePreselectEnquiry = (interest, note = '') => {
    setSelectedInterest(interest);
    setSelectedNote(note);
  };

  const handleClearPreselection = () => {
    setSelectedInterest('');
    setSelectedNote('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onJoinClick={(interest) => handlePreselectEnquiry(interest)}
      />

      <main id="main-content">
        <Hero onJoinClick={(interest) => handlePreselectEnquiry(interest)} />
        <About />
        <Programs
          onEnquire={(programName) =>
            handlePreselectEnquiry(programName, `Interested in joining the ${programName} program.`)
          }
        />
        <WhyUs />
        <Trainers onTrainWith={handlePreselectEnquiry} />
        <Membership onSelectPlan={handlePreselectEnquiry} />
        <Testimonials />
        <CtaBand onClaimTrial={(interest) => handlePreselectEnquiry(interest)} />
      </main>

      <ContactFooter
        selectedInterest={selectedInterest}
        selectedNote={selectedNote}
        onInterestChange={setSelectedInterest}
        onNoteChange={setSelectedNote}
        onClearPreselection={handleClearPreselection}
      />
    </MotionConfig>
  );
}
