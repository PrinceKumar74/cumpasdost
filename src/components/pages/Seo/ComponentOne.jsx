import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const pillars = [
  { no: '01', title: 'Technical SEO', text: 'Crawlability, site architecture, structured data, and Core Web Vitals.' },
  { no: '02', title: 'On-page & content', text: 'Page structure, intent alignment, and content that answers real queries.' },
  { no: '03', title: 'Measurement', text: 'Clean analytics, search console tracking, and reporting tied to qualified traffic.' },
];

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="rc-eyebrow">SEO / Overview</p>
            <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
              Build visibility that lasts, not spikes that fade.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
              Search growth comes from sound foundations and useful content. We fix what holds a site back and build what helps it earn durable rankings.
            </p>
            <Link to="/contact" className="rc-btn rc-btn-primary mt-7">
              Request an SEO review
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 grid border-t border-l border-[var(--rc-border)] md:grid-cols-3">
          {pillars.map((item) => (
            <div key={item.no} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-paper)] p-8">
              <span className="font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{item.no}</span>
              <h2 className="mt-6 text-lg font-semibold text-[var(--rc-ink)]">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
