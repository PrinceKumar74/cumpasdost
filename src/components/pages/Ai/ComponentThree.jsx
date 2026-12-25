import React from 'react';

const principles = [
  {
    no: '01',
    title: 'Define the use case',
    description: 'We identify a specific, repetitive task with a clear baseline and a measurable outcome.',
  },
  {
    no: '02',
    title: 'Pilot before scaling',
    description: 'A small proof of concept with real inputs lets us verify value and reliability before wider investment.',
  },
  {
    no: '03',
    title: 'Keep humans in control',
    description: 'Outputs are reviewed where accuracy matters, with clear escalation paths and documented limitations.',
  },
  {
    no: '04',
    title: 'Protect your data',
    description: 'We consider data handling, access, and retention from the start — not as an afterthought.',
  },
];

export default function ComponentThree() {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="rc-eyebrow">Our approach</p>
            <h2 className="rc-display mt-5 text-[clamp(2rem,3.6vw,3rem)]">
              Responsible implementation, step by step
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
              Hype fades; good processes remain. We focus on AI work that fits into how your business already operates and that your team can understand and maintain.
            </p>
          </div>

          <div className="grid border-t border-l border-[var(--rc-border)] sm:grid-cols-2 lg:col-span-7">
            {principles.map((item) => (
              <div key={item.no} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-paper)] p-7">
                <span className="font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{item.no}</span>
                <h3 className="mt-5 text-base font-semibold text-[var(--rc-ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
