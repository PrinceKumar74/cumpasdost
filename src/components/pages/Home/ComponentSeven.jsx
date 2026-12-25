import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const ComponentSeven = () => {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container">
        <div className="grid gap-8 border-b border-[var(--rc-border)] pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="rc-eyebrow">05 / Client perspective</p>
            <h2 className="rc-display mt-5 text-[clamp(2rem,3.6vw,3rem)]">
              Built on working relationships, not one-off transactions.
            </h2>
          </div>
          <Link to="/contact" className="rc-btn rc-btn-primary lg:col-span-4 lg:justify-self-end">
            Talk to our team
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Testimonial */}
          <figure className="flex flex-col justify-between border border-[var(--rc-border)] bg-[var(--rc-paper)] p-8 lg:col-span-7 lg:p-12">
            <div>
              <span className="font-[var(--rc-font-mono)] text-4xl leading-none text-[var(--rc-accent)]" aria-hidden="true">“</span>
              <blockquote className="mt-4 text-lg leading-relaxed text-[var(--rc-ink)] sm:text-xl">
                We are really impressed with the website. Big thanks to the team for everything they did throughout our journey. A great company to work with and one we would happily recommend.
              </blockquote>
            </div>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-[var(--rc-border)] pt-6">
              <span className="flex h-11 w-11 items-center justify-center border border-[var(--rc-border-strong)] bg-[var(--rc-surface)] font-[var(--rc-font-mono)] text-xs font-semibold text-[var(--rc-ink)]">
                GD
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--rc-ink)]">Gagan Deep</span>
                <span className="block text-xs text-[var(--rc-text-muted)]">Founder, Hairlyf</span>
              </span>
            </figcaption>
          </figure>

          {/* Metrics */}
          <div className="grid gap-8 lg:col-span-5">
            <div className="flex flex-1 flex-col justify-between border border-[var(--rc-border)] p-8">
              <span className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
                Delivery success rate
              </span>
              <p className="mt-8 font-[var(--rc-font-display)] text-6xl font-semibold tracking-[-0.04em] text-[var(--rc-ink)]">
                98<span className="text-[var(--rc-accent)]">%</span>
              </p>
              <p className="mt-4 text-sm text-[var(--rc-text-secondary)]">
                Projects delivered against agreed scope and timelines.
              </p>
            </div>

            <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-8">
              <span className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
                Ongoing partnerships
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[var(--rc-ink)]">Support that continues after launch</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">
                Clients return to us for new releases, campaigns, and next-phase improvements because the same team understands the work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComponentSeven;
