import React from 'react';

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description: 'We audit your site, search visibility, analytics, and competitors to establish a factual baseline.',
  },
  {
    number: '02',
    title: 'Analyze',
    description: 'We identify technical blockers, content gaps, and the highest-value opportunities for your market.',
  },
  {
    number: '03',
    title: 'Strategize',
    description: 'We build a prioritised roadmap with clear deliverables, owners, and expected measures of success.',
  },
  {
    number: '04',
    title: 'Measure',
    description: 'Tracking is configured around qualified traffic, leads, and conversions rather than raw impressions.',
  },
  {
    number: '05',
    title: 'Report',
    description: 'You receive plain-language reporting on what changed, what worked, and what comes next.',
  },
  {
    number: '06',
    title: 'Adjust',
    description: 'We refine the plan from observed results so performance compounds over time.',
  },
];

const ProcessCard = ({ number, title, description }) => (
  <div className="flex items-start gap-5 border border-[var(--rc-border)] bg-[var(--rc-surface)] p-7">
    <span className="font-[var(--rc-font-mono)] text-xs font-medium text-[var(--rc-accent)]">{number}</span>
    <div>
      <h3 className="text-base font-semibold uppercase tracking-[0.04em] text-[var(--rc-ink)]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{description}</p>
    </div>
  </div>
);

export default function ComponentTwo() {
  return (
    <section className="rc-section bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="border-b border-[var(--rc-border)] pb-12">
          <p className="rc-eyebrow">Work progress</p>
          <h2 className="rc-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3rem)]">
            A clear path to SEO and digital marketing results
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step) => (
            <ProcessCard key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}
