import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ComponentThree() {
  return (
    <section className="rc-section border-t border-[var(--rc-border)] bg-[var(--rc-ink)] text-white">
      <div className="rc-container grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#94a3b8]">
            Next step
          </p>
          <h2 className="mt-5 font-[var(--rc-font-display)] text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-white">
            Let’s build durable search visibility.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#cbd5e1]">
            Tell us about your site and your market. We will give you a direct assessment of where the opportunities are and what it would take to act on them.
          </p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Link to="/contact" className="rc-btn rc-btn-accent">
            Request an SEO review
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
