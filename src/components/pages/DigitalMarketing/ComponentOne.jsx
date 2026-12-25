import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import img1 from '../../../assets/marketingPics/main.png';

const focusAreas = [
  { no: '01', title: 'Search & SEO', text: 'Build durable organic visibility through technical foundations and useful content.' },
  { no: '02', title: 'Paid Acquisition', text: 'Structured campaigns with clear budgets, conversion tracking, and steady optimisation.' },
  { no: '03', title: 'Analytics & Reporting', text: 'Straightforward reporting tied to leads, revenue, and cost — not vanity metrics.' },
];

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="rc-eyebrow">Digital Marketing / Overview</p>
            <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
              Marketing measured by what it delivers.
            </h1>
            <p className="rc-lead mt-8">
              We plan and run digital marketing programmes that connect the right audience to the right message — with transparent reporting and continuous optimisation.
            </p>
            <div className="mt-10">
              <Link to="/contact" className="rc-btn rc-btn-primary">
                Request a marketing plan
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2 sm:p-3 lg:col-span-6">
            <img src={img1} alt="Marketing strategy discussion" className="w-full object-cover" />
          </div>
        </div>

        <div className="mt-16 grid border-t border-l border-[var(--rc-border)] md:grid-cols-3">
          {focusAreas.map((item) => (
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
