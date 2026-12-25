import React from 'react';
import { Search, Zap, ShieldCheck, Compass } from 'lucide-react';
import picThree from '../../../assets/aboutPics/picThree.png';

const values = [
  {
    icon: Search,
    title: 'Transparency',
    description: 'Open communication, clear scopes, and honest reporting — so you always know what is happening and why.',
  },
  {
    icon: Zap,
    title: 'Efficiency',
    description: 'Focused execution and sensible process that respect your time and budget without cutting corners on quality.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability',
    description: 'We own our commitments from first brief through launch and follow-up, with defined review points along the way.',
  },
  {
    icon: Compass,
    title: 'Clarity of purpose',
    description: 'Every decision is tied back to a business objective, not to what happens to be fashionable at the moment.',
  },
];

const OurValues = () => {
  return (
    <section className="rc-section border-b border-[var(--rc-border)] bg-[var(--rc-paper)]">
      <div className="rc-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2 sm:p-3 lg:order-1 lg:col-span-5">
          <img src={picThree} alt="Team working together" className="aspect-[4/5] w-full object-cover" />
        </div>

        <div className="lg:order-2 lg:col-span-7">
          <p className="rc-eyebrow">Our values</p>
          <h2 className="rc-display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
            The principles behind how we work
          </h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
            Good client work comes from disciplined habits, not slogans. These are the standards we hold ourselves to on every project.
          </p>

          <div className="mt-10 grid gap-px border border-[var(--rc-border)] bg-[var(--rc-border)] sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="bg-[var(--rc-surface)] p-6">
                  <Icon className="h-5 w-5 text-[var(--rc-accent)]" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold text-[var(--rc-ink)]">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurValues;
