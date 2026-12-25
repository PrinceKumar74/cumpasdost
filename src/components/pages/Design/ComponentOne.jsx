import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import img1 from '../../../assets/design/done.png';
import img2 from '../../../assets/design/dtwo.png';

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rc-eyebrow">UI/UX Design / Overview</p>
            <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
              Considered design that makes the complex feel simple.
            </h1>
          </div>
          <p className="rc-lead lg:col-span-5">
            We design websites, interfaces, and brand materials from a clear system — built around how people actually use them and what your business needs them to do.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2">
            <img src={img1} alt="Design colour and material swatches" className="w-full object-cover" />
          </div>
          <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2">
            <img src={img2} alt="Design portfolio displayed on a desktop screen" className="w-full object-cover" />
          </div>
        </div>

        <div className="mt-10">
          <Link to="/contact" className="rc-btn rc-btn-primary">
            Discuss a design project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
