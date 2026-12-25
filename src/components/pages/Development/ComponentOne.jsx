import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import css from '../../../assets/developmentPics/css.png';
import javascript from '../../../assets/developmentPics/javascript.svg';
import tailwind from '../../../assets/developmentPics/tailwind.svg';
import html from '../../../assets/developmentPics/html.svg';
import react from '../../../assets/developmentPics/react.svg';
import angular from '../../../assets/developmentPics/angular.svg';
import mongodb from '../../../assets/developmentPics/mongodb.svg';
import nodejs from '../../../assets/developmentPics/nodejs.svg';
import figma from '../../../assets/developmentPics/figma.svg';
import canvas from '../../../assets/developmentPics/canvas.svg';

const toolStack = [
  { src: angular, alt: 'Angular' },
  { src: react, alt: 'React' },
  { src: html, alt: 'HTML5' },
  { src: css, alt: 'CSS3' },
  { src: javascript, alt: 'JavaScript' },
  { src: nodejs, alt: 'Node.js' },
  { src: figma, alt: 'Figma' },
  { src: canvas, alt: 'Canvas' },
  { src: mongodb, alt: 'MongoDB' },
  { src: tailwind, alt: 'Tailwind CSS' },
];

export default function ComponentOne() {
  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="rc-eyebrow">Web Development / Overview</p>
            <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">
              Software solutions built for growing businesses.
            </h1>
          </div>
          <p className="rc-lead lg:col-span-5">
            From corporate websites to custom web applications, we build reliable systems that are fast, accessible, and straightforward to maintain.
          </p>
        </div>

        <div className="mt-10">
          <Link to="/contact" className="rc-btn rc-btn-primary">
            Discuss a build
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-16 border-t border-[var(--rc-border)] pt-8">
          <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
            Technologies we work with
          </p>
          <div className="mt-6 grid grid-cols-2 border-l border-t border-[var(--rc-border)] sm:grid-cols-5">
            {toolStack.map(({ src, alt }) => (
              <div
                key={alt}
                className="flex h-24 items-center justify-center border-r border-b border-[var(--rc-border)] bg-[var(--rc-paper)] p-4"
              >
                <img src={src} alt={alt} className="max-h-9 max-w-9 object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
