import React from 'react';
import PickOne from '../../../assets/aboutPics/picOne.png';

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <p className="rc-eyebrow">About / ROOTCODEAI</p>
        <h1 className="rc-display mt-6 max-w-4xl text-[clamp(2.5rem,5vw,4rem)]">
          A digital agency built around clarity, craft, and results.
        </h1>
        <p className="rc-lead mt-8">
          We design, build, and market websites and digital products for businesses that want work done properly — with clear communication and measurable outcomes.
        </p>
        <div className="mt-12 border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2 sm:p-3">
          <img
            className="w-full h-auto object-cover"
            src={PickOne}
            alt="Team reviewing a website design together"
          />
        </div>
      </div>
    </section>
  );
}
