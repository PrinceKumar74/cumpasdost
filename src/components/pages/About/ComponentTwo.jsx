import React from 'react';

const disciplines = [
  { no: '01', name: 'Strategy', text: 'Research, positioning, and defined success measures.' },
  { no: '02', name: 'Design', text: 'Interfaces and identities built on a clear system.' },
  { no: '03', name: 'Engineering', text: 'Reliable, accessible, and maintainable implementation.' },
  { no: '04', name: 'Growth', text: 'Search, content, and campaigns tied to real demand.' },
];

const ComponentTwo = () => {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-paper)]">
      <div className="rc-container py-12 lg:py-16">
        <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
          How we are organised
        </p>
        <div className="mt-6 grid border-t border-l border-[var(--rc-border)] sm:grid-cols-2 lg:grid-cols-4">
          {disciplines.map((item) => (
            <div key={item.no} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-surface)] p-6">
              <span className="font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{item.no}</span>
              <h2 className="mt-4 text-base font-semibold text-[var(--rc-ink)]">{item.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComponentTwo;
