import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import img1 from '../../../assets/design/gridone.png';
import img2 from '../../../assets/design/gridtwo.png';
import img3 from '../../../assets/design/gridthree.png';
import img4 from '../../../assets/design/gridfour.png';
import img5 from '../../../assets/design/gridfive.png';
import img6 from '../../../assets/design/gridsix.png';

const servicesData = [
  {
    no: '01',
    title: 'Web Design',
    description: 'A website is often the first impression of your brand. We design clear, responsive interfaces tailored to your goals — from focused landing pages to full-scale platforms.',
    imageUrl: img1,
    altText: 'Person working on a laptop',
  },
  {
    no: '02',
    title: 'Presentation Design',
    description: 'PowerPoint remains a business essential. We turn dense information into structured, legible decks for client pitches and internal communication.',
    imageUrl: img2,
    altText: 'Presentation slide on a laptop screen',
  },
  {
    no: '03',
    title: 'Motion & Animated Design',
    description: 'Purposeful motion and transitions that clarify a story rather than distract from it — built for decks, web, and social channels.',
    imageUrl: img3,
    altText: 'Mobile product design shown on a phone',
  },
  {
    no: '04',
    title: 'UI/UX Design',
    description: 'Research-informed interfaces that balance user needs with commercial objectives, documented with reusable components and clear specifications.',
    imageUrl: img4,
    altText: 'UI/UX wireframe sketches on paper',
  },
  {
    no: '05',
    title: 'Logo & Identity',
    description: 'Memorable marks and supporting identity systems that reflect your positioning and hold up across every format.',
    imageUrl: img5,
    altText: 'Branded coffee cup showing a logo design',
  },
  {
    no: '06',
    title: 'Banner & Campaign Design',
    description: 'Consistent visual assets for websites, advertising, and social campaigns, designed to perform and stay on-brand.',
    imageUrl: img6,
    altText: 'Banner design displayed on a tablet',
  },
];

export default function ComponentTwo() {
  return (
    <section className="rc-section bg-[var(--rc-paper)]">
      <div className="rc-container">
        <div className="border-b border-[var(--rc-border)] pb-12">
          <p className="rc-eyebrow">Design capabilities</p>
          <h2 className="rc-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3rem)]">
            Every touchpoint, held to one standard
          </h2>
          <p className="rc-lead mt-5">
            Consistent visual language across your website, presentations, and campaigns — designed as a system, not one-off assets.
          </p>
        </div>

        <div className="mt-12 space-y-6">
          {servicesData.map((service) => (
            <article key={service.no} className="grid border border-[var(--rc-border)] bg-[var(--rc-surface)] md:grid-cols-12">
              <div className="border-b border-[var(--rc-border)] bg-[var(--rc-subtle)] p-4 md:col-span-5 md:border-b-0 md:border-r md:p-6">
                <img src={service.imageUrl} alt={service.altText} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-10">
                <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-accent)]">{service.no} / 06</span>
                <h3 className="mt-4 text-2xl font-semibold text-[var(--rc-ink)]">{service.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--rc-text-secondary)]">{service.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-[var(--rc-border)] pt-8">
          <Link to="/contact" className="rc-link-arrow">
            Request a design consultation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
