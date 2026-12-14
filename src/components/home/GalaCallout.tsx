import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../common/Container';
import Reveal from '@/components/common/Reveal';

const facts = [
  { label: 'Edition', value: 'The Legacy Code' },
  { label: 'Date', value: '11 December 2026' },
  { label: 'Venue', value: 'Hyatt Regency, Dar es Salaam' },
];

const GalaCallout = () => (
  <section className="section bg-ivory" aria-labelledby="gala-title">
    <Container>
      <Reveal className="grid gap-10 rounded-sm border border-gold/50 bg-white p-7 sm:p-10 lg:grid-cols-12 lg:gap-16 lg:p-14">
        <div className="lg:col-span-7">
          <p className="eyebrow">Impact Business Awards (IBA)</p>
          <h2 id="gala-title" className="mt-5 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Thank you for celebrating the businesses shaping Tanzania's future.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            The Impact Business Awards 2026 brought leaders together for The Legacy Code breakfast. Registration for this edition is closed. Join the IBB+ Community to hear first about the next one.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/community" className="btn-primary">
              Join the IBB+ Community <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/feedback" className="btn-outline">Share your feedback</Link>
          </div>
        </div>
        <dl className="divide-y divide-stone border-y border-stone self-center lg:col-span-5">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 py-5">
              <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-muted">{f.label}</dt>
              <dd className="text-right font-semibold text-navy">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Container>
  </section>
);

export default GalaCallout;
