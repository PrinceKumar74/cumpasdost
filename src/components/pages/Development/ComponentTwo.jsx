import React from 'react';
import { MonitorSmartphone, Smartphone, Globe, Wrench, Workflow, Layers } from 'lucide-react';

const services = [
  {
    icon: MonitorSmartphone,
    title: 'Web Apps',
    description: 'Custom applications and internal platforms designed around the way your team and customers actually work.',
    tech: ['REACT', 'ANGULAR', 'VUE', 'NODE.JS'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Cross-platform mobile products with consistent interfaces and dependable performance across devices.',
    tech: ['REACT NATIVE', 'FLUTTER', 'IOS', 'ANDROID'],
  },
  {
    icon: Globe,
    title: 'Business Websites',
    description: 'Fast, structured corporate and commerce websites with technical SEO and content management built in.',
    tech: ['SHOPIFY', 'WORDPRESS', 'WOOCOMMERCE'],
  },
  {
    icon: Wrench,
    title: 'Maintenance & Testing',
    description: 'Ongoing updates, quality assurance, and monitoring to keep your systems secure and reliable.',
    tech: ['GIT', 'GITHUB', 'JIRA', 'DOCKER'],
  },
  {
    icon: Workflow,
    title: 'API & Integrations',
    description: 'Clean APIs and integrations that connect your website with the tools your business already relies on.',
    tech: ['GRAPHQL', 'POSTMAN', 'LARAVEL', 'DJANGO'],
  },
  {
    icon: Layers,
    title: 'Full-Stack Engineering',
    description: 'Front-end, back-end, and cloud delivery handled as one coherent engineering effort.',
    tech: ['FRONTEND', 'BACKEND', 'DEVOPS', 'CLOUD'],
  },
];

export default function ComponentTwo() {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="border-b border-[var(--rc-border)] pb-12">
          <p className="rc-eyebrow">Engineering services</p>
          <h2 className="rc-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3rem)]">
            What we can build and support
          </h2>
          <p className="rc-lead mt-5">
            From new digital products to process optimisation and long-term support, we partner with businesses to deliver dependable engineering.
          </p>
        </div>

        <div className="mt-12 grid gap-px border border-[var(--rc-border)] bg-[var(--rc-border)] md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="flex flex-col bg-[var(--rc-surface)] p-8 lg:p-10">
                <Icon className="h-7 w-7 text-[var(--rc-ink)]" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-7 text-xl font-semibold text-[var(--rc-ink)]">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{service.description}</p>
                <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--rc-border)] pt-5 font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.08em] text-[var(--rc-text-muted)]">
                  {service.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
