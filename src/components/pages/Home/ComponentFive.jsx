import React from 'react';

const principles = [
  {
    no: '01',
    title: 'Clear thinking',
    description: 'We define the problem and the measure of success before proposing a solution.',
  },
  {
    no: '02',
    title: 'Considered execution',
    description: 'Design and engineering are built together, with quality checked at every handoff.',
  },
  {
    no: '03',
    title: 'Tailored to your business',
    description: 'No recycled templates — every system is shaped around your goals and constraints.',
  },
  {
    no: '04',
    title: 'Evidence over guesswork',
    description: 'Decisions are grounded in user behaviour, technical data, and campaign performance.',
  },
];

function ComponentFive() {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container">
        <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="rc-eyebrow">03 / Why ROOTCODEAI</p>
            <h2 className="rc-display mt-5 text-[clamp(2rem,3.6vw,3rem)]">A partner, not just a vendor</h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[var(--rc-text-secondary)] lg:col-span-6">
            We treat each project as a long-term responsibility. That means honest advice, clean handover, and work that continues to serve your business after launch. Our aim is to make the complex parts of digital straightforward for the people running the business.
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-t border-[var(--rc-border)] sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <div key={item.no} className="border-r border-b border-[var(--rc-border)] p-8">
              <span className="font-[var(--rc-font-mono)] text-[11px] font-medium tracking-[0.12em] text-[var(--rc-accent)]">
                {item.no}
              </span>
              <h3 className="mt-8 text-lg font-semibold text-[var(--rc-ink)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ComponentFive;
