import React from 'react';
import picTwo from '../../../assets/aboutPics/picTwo.png';

const OurStory = () => {
  return (
    <section className="rc-section border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <p className="rc-eyebrow">Our story</p>
          <h2 className="rc-display mt-6 text-[clamp(2rem,3.6vw,3rem)]">
            More than five years of building for the web.
          </h2>
          <p className="mt-8 text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
            For more than five years, we have delivered work across technology and marketing. Our team combines design thinking with practical engineering to build solutions that support real business growth.
          </p>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
            From early-stage businesses to established teams, we focus on dependable delivery and long-term value — work that stays maintainable, measurable, and easy to build on.
          </p>
        </div>

        <div className="border border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2 sm:p-3 lg:col-span-6">
          <img src={picTwo} alt="Team collaborating on a project" className="w-full h-auto object-cover" />
        </div>
      </div>
    </section>
  );
};

export default OurStory;
