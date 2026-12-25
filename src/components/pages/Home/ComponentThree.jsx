import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, PenTool, Code2, Megaphone, LayoutGrid, Search, Target } from 'lucide-react';

const services = [
  {
    no: '01',
    icon: PenTool,
    title: 'Branding',
    description: 'Positioning, visual identity, and brand systems that give your business a consistent, credible presence.',
    to: '/services/ui-ux-design',
  },
  {
    no: '02',
    icon: Code2,
    title: 'Web Development',
    description: 'Fast, responsive websites and web applications engineered for reliability, accessibility, and scale.',
    to: '/services/web-development',
  },
  {
    no: '03',
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Data-led campaigns across search, social, and paid media with clear attribution and ongoing optimisation.',
    to: '/services/digital-marketing',
  },
  {
    no: '04',
    icon: LayoutGrid,
    title: 'UI/UX Design',
    description: 'Research-informed interfaces and design systems that make complex products feel straightforward.',
    to: '/services/ui-ux-design',
  },
  {
    no: '05',
    icon: Search,
    title: 'SEO',
    description: 'Technical foundations, content structure, and on-page work that build durable organic traffic.',
    to: '/services/seo',
  },
  {
    no: '06',
    icon: Target,
    title: 'Ads Campaigns',
    description: 'Targeted paid acquisition built around conversion economics, tested creative, and disciplined budgets.',
    to: '/services/digital-marketing',
  },
];

function ComponentThree() {
  return (
    <section className="rc-section bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="grid gap-8 border-b border-[var(--rc-border)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rc-eyebrow">02 / Services</p>
            <h2 className="rc-display mt-5 text-[clamp(2rem,3.6vw,3rem)]">What we do</h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[var(--rc-text-secondary)] lg:col-span-5">
            Every engagement starts with understanding the business behind the brief. We combine design, engineering, and growth under one roof so the work stays coherent from first sketch to measurable result.
          </p>
        </div>

        <div className="grid grid-cols-1 border-b border-l border-[var(--rc-border)] md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.no}
                to={service.to}
                className="group flex flex-col justify-between border-r border-t border-[var(--rc-border)] bg-[var(--rc-surface)] p-8 transition-colors hover:bg-[var(--rc-subtle)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon className="h-6 w-6 text-[var(--rc-ink)]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-text-muted)]">{service.no}</span>
                  </div>
                  <h3 className="mt-8 text-xl font-semibold text-[var(--rc-ink)]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{service.description}</p>
                </div>
                <span className="rc-link-arrow mt-8">
                  Learn more
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ComponentThree;
