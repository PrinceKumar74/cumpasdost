import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import img1 from '../../../assets/marketingPics/one.png';
import img2 from '../../../assets/marketingPics/two.png';
import img3 from '../../../assets/marketingPics/three.png';
import img4 from '../../../assets/marketingPics/four.png';
import img5 from '../../../assets/marketingPics/five.png';

const stages = [
  {
    no: '01',
    imgSrc: img1,
    title: 'Understand the requirements',
    description: 'We start with your business goals, current performance, and the constraints that shape a realistic plan.',
  },
  {
    no: '02',
    imgSrc: img2,
    title: 'Build the plan',
    description: 'Channels, budget allocation, messaging, and measurable targets are defined before spend begins.',
  },
  {
    no: '03',
    imgSrc: img3,
    title: 'Execute with discipline',
    description: 'Campaigns, creative, and technical changes are rolled out with clear ownership and review checkpoints.',
  },
  {
    no: '04',
    imgSrc: img4,
    title: 'Optimise for outcomes',
    description: 'We monitor performance and adjust based on evidence — improving conversion efficiency over time.',
  },
  {
    no: '05',
    imgSrc: img5,
    title: 'Build long-term value',
    description: 'The goal is compounding growth: documented learnings, reusable assets, and a partnership that lasts.',
  },
];

export default function ComponentTwo() {
  return (
    <section className="rc-section bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="border-b border-[var(--rc-border)] pb-12">
          <p className="rc-eyebrow">Our approach</p>
          <h2 className="rc-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3rem)]">
            A structured path from brief to measurable growth
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stages.map((stage) => (
            <article key={stage.no} className="border border-[var(--rc-border)] bg-[var(--rc-surface)]">
              <div className="border-b border-[var(--rc-border)] bg-[var(--rc-subtle)] p-2">
                <img src={stage.imgSrc} alt="" className="h-48 w-full object-cover" />
              </div>
              <div className="p-7">
                <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-accent)]">{stage.no} / 05</span>
                <h3 className="mt-4 text-lg font-semibold text-[var(--rc-ink)]">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{stage.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-[var(--rc-border)] pt-8">
          <Link to="/contact" className="rc-link-arrow">
            Talk to our team
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
