import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const process = [
  {
    no: '01',
    title: 'Discovery',
    text: 'We map your objectives, audience, constraints, and the metrics that will define success.',
  },
  {
    no: '02',
    title: 'Architecture & design',
    text: 'Information structure, interface design, and a visual system reviewed with you before build.',
  },
  {
    no: '03',
    title: 'Build & launch',
    text: 'Production engineering with accessibility, performance, and technical SEO handled from day one.',
  },
  {
    no: '04',
    title: 'Measure & refine',
    text: 'Post-launch reporting and iterative improvements tied to real business outcomes.',
  },
];

const ComponentSix = () => {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="rc-eyebrow">04 / How we work</p>
            <h2 className="rc-display mt-5 text-[clamp(2rem,3.6vw,3rem)]">A clear process from brief to result</h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
              No black boxes. Each stage has defined deliverables, a review point, and a single point of contact.
            </p>
            <Link to="/services" className="rc-btn rc-btn-secondary mt-8">
              View all services
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <div className="grid border-t border-l border-[var(--rc-border)] sm:grid-cols-2">
              {process.map((step) => (
                <div key={step.no} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-surface)] p-8">
                  <span className="font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{step.no} / 04</span>
                  <h3 className="mt-8 text-xl font-semibold text-[var(--rc-ink)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComponentSix;
