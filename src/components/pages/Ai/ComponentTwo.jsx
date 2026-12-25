import React from 'react';

const services = [
  {
    no: '01',
    title: 'Workflow & process automation',
    description: 'Automate lead handling, reporting, content updates, and internal handoffs so your team spends less time on repetitive work.',
  },
  {
    no: '02',
    title: 'AI-assisted content production',
    description: 'Set up repeatable, brand-consistent workflows for copy, campaign variants, and documentation — always with human review.',
  },
  {
    no: '03',
    title: 'Developer productivity',
    description: 'Integrate coding assistants and testing workflows that speed up delivery without sacrificing code quality or security.',
  },
  {
    no: '04',
    title: 'Custom integrations & agents',
    description: 'Connect models to your own data and systems through well-defined APIs, with clear boundaries, logging, and fallback behaviour.',
  },
];

export default function ComponentTwo() {
  return (
    <section className="rc-section bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="border-b border-[var(--rc-border)] pb-12">
          <p className="rc-eyebrow">What we implement</p>
          <h2 className="rc-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3rem)]">
            Solutions chosen for usefulness, not novelty
          </h2>
          <p className="rc-lead mt-5">
            We start with the task, not the technology. Where AI is a good fit, we build a small, measurable pilot before committing to a wider rollout.
          </p>
        </div>

        <div className="mt-12 grid border-t border-l border-[var(--rc-border)] md:grid-cols-2">
          {services.map((service) => (
            <article key={service.no} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-surface)] p-8 lg:p-10">
              <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-accent)]">{service.no} / 04</span>
              <h3 className="mt-6 text-xl font-semibold text-[var(--rc-ink)]">{service.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--rc-text-secondary)]">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
