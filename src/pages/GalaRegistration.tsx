import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import Reveal from '@/components/common/Reveal';
import { HighlightsVideo } from '@/components/home';
import hero from '@/assets/photos/hero.jpg';

// Registration for IBA 2026 is closed: the event took place on 11 December 2026.
// The old form lives in components/common/GalaRegistrationForm.tsx for the next edition.
export default function GalaRegistration() {
  useEffect(() => { document.title = 'Impact Business Awards (IBA) 2026 | IBB+ Tanzania'; }, []);
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-white">
        <img src={hero} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/85 to-navy-deep" />
        <Container className="relative py-16 sm:py-24">
          <p className="eyebrow text-gold-soft">Impact Business Awards</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.1] sm:text-5xl">Impact Business Awards 2026</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">
            The Legacy Code took place on 11 December 2026 at the Hyatt Regency, Dar es Salaam. Thank you to everyone who joined us. Registration for this edition is now closed.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/community" className="btn-gold">Join the IBB+ Community <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/feedback" className="btn-outline-light">Share your feedback</Link>
          </div>
        </Container>
      </section>

      <HighlightsVideo />

      <section className="section bg-white">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center">The next edition</p>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">Be the first to hear about the next awards.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              Join the IBB+ Community and we will let you know when registration opens for the next Impact Business Awards and breakfast editions.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/community" className="btn-primary">Join the IBB+ Community <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/contactus" className="btn-outline">Get in touch</Link>
            </div>
            <p className="mt-8 text-sm text-ink-muted">
              Questions about a past registration or payment? <a href="mailto:ibb@impactadvisory.co.tz" className="font-semibold text-navy">ibb@impactadvisory.co.tz</a>
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
