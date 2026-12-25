import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Workflow, BarChart3, FileText } from 'lucide-react';

const capabilities = [
  {
    icon: Workflow,
    title: 'Workflow automation',
    text: 'Connect the tools your team already uses and remove repetitive manual steps with reliable, documented processes.',
  },
  {
    icon: BarChart3,
    title: 'Data & reporting',
    text: 'Bring scattered data into clear dashboards and summaries that support faster, better-informed decisions.',
  },
  {
    icon: FileText,
    title: 'Content & knowledge systems',
    text: 'Practical assistance for drafting, organising, and finding information — with human review built into the workflow.',
  },
];

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rc-eyebrow">AI Solutions / Overview</p>
            <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
              Practical AI, applied to real business problems.
            </h1>
          </div>
          <p className="rc-lead lg:col-span-5">
            We help businesses identify where AI genuinely saves time or improves decisions, then design, integrate, and document solutions that people can trust and maintain.
          </p>
        </div>

        <div className="mt-10">
          <Link to="/contact" className="rc-btn rc-btn-primary">
            Discuss an AI use case
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16 grid border-t border-l border-[var(--rc-border)] md:grid-cols-3">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border-r border-b border-[var(--rc-border)] bg-[var(--rc-paper)] p-8">
                <Icon className="h-6 w-6 text-[var(--rc-accent)]" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="mt-7 text-lg font-semibold text-[var(--rc-ink)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
