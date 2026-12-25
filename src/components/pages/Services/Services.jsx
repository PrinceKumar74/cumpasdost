import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Palette, TrendingUp, ArrowUpRight, Check } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Web Development',
    icon: Code2,
    description: 'Build powerful, scalable web applications with modern technologies and sound engineering practice.',
    features: [
      'Custom Web Applications',
      'E-commerce Solutions',
      'API Development & Integration',
      'Performance Optimization',
    ],
    link: '/services/web-development',
  },
  {
    id: '02',
    title: 'UI/UX Design',
    icon: Palette,
    description: 'Create clear, user-centred interfaces that make products easier to use and more effective for your business.',
    features: [
      'User Interface Design',
      'User Experience Research',
      'Prototyping & Wireframing',
      'Design System Development',
    ],
    link: '/services/ui-ux-design',
  },
  {
    id: '03',
    title: 'Digital Marketing',
    icon: TrendingUp,
    description: 'Grow your brand with data-driven marketing strategies built around measurable commercial results.',
    features: [
      'SEO & Content Strategy',
      'Social Media Marketing',
      'PPC Campaigns',
      'Analytics & Reporting',
    ],
    link: '/services/digital-marketing',
  },
];

const Services = () => {
  return (
    <div className="bg-[var(--rc-paper)]">
      <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
        <div className="rc-container py-16 lg:py-24">
          <p className="rc-eyebrow">Services / Overview</p>
          <h1 className="rc-display mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4rem)]">
            Focused capabilities, delivered with care.
          </h1>
          <p className="rc-lead mt-6">
            Three core disciplines that work better together: strategy and design, engineering, and growth.
          </p>
        </div>
      </section>

      <section className="rc-section">
        <div className="rc-container">
          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article key={service.id} className="flex flex-col border border-[var(--rc-border)] bg-[var(--rc-surface)] p-8 lg:p-10">
                  <div className="flex items-center justify-between border-b border-[var(--rc-border)] pb-6">
                    <Icon className="h-7 w-7 text-[var(--rc-ink)]" strokeWidth={1.5} aria-hidden="true" />
                    <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-text-muted)]">{service.id}</span>
                  </div>

                  <h2 className="mt-8 text-2xl font-semibold text-[var(--rc-ink)]">{service.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{service.description}</p>

                  <ul className="mt-8 flex-1 space-y-3 border-t border-[var(--rc-border)] pt-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-[var(--rc-text-secondary)]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rc-accent)]" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={service.link} className="rc-link-arrow mt-8">
                    Learn more
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--rc-border)] bg-[var(--rc-ink)] text-white">
        <div className="rc-container flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#94a3b8]">Next step</p>
            <h2 className="mt-4 font-[var(--rc-font-display)] text-3xl font-semibold tracking-[-0.03em] text-white">
              Not sure where to start?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#cbd5e1]">
              Tell us the outcome you want and we will recommend the right combination of work.
            </p>
          </div>
          <Link to="/contact" className="rc-btn rc-btn-accent shrink-0">
            Schedule a consultation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
