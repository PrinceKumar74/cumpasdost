import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const LetHelp = () => {
  return (
    <section className="rc-section bg-[var(--rc-ink)] text-white">
      <div className="rc-container grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[#94a3b8]">
            Start a conversation
          </p>
          <h2 className="mt-5 font-[var(--rc-font-display)] text-[clamp(2rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] text-white">
            Let’s talk about your next project.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#cbd5e1]">
            Bring us a brief, an idea, or a problem to solve. We will give you a direct answer on scope, approach, and what it takes to move forward.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Link to="/contact" className="rc-btn rc-btn-accent">
            Contact us
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LetHelp;
