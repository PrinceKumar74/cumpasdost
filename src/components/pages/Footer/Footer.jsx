import React from 'react';
import { Mail, Phone, ArrowUpRight, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../../../assets/logo/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[var(--rc-ink)] text-[#cbd5e1]">
      <div className="rc-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="ROOTCODEAI — Home">
              <img src={logo} alt="" className="h-10 w-10 object-contain" />
              <span className="font-[var(--rc-font-display)] text-lg font-bold tracking-[-0.03em] text-white">
                ROOTCODE<span className="text-[#7dd3fc]">AI</span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#94a3b8]">
              A full-service digital partner for web design, engineering, search, and performance marketing. We build considered digital products for growing businesses.
            </p>
            <a
              href="https://www.instagram.com/rootcodeai_com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ROOTCODEAI on Instagram"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center border border-white/20 text-[#cbd5e1] transition-colors hover:border-white hover:text-white"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#94a3b8]">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/services/web-development" className="text-[#e2e8f0] hover:text-white">Web Development</Link></li>
              <li><Link to="/services/ui-ux-design" className="text-[#e2e8f0] hover:text-white">UI/UX Design</Link></li>
              <li><Link to="/services/digital-marketing" className="text-[#e2e8f0] hover:text-white">Digital Marketing</Link></li>
              <li><Link to="/services/seo" className="text-[#e2e8f0] hover:text-white">SEO</Link></li>
              <li><Link to="/ai" className="text-[#e2e8f0] hover:text-white">AI Solutions</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h2 className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#94a3b8]">Company</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/about" className="text-[#e2e8f0] hover:text-white">About Us</Link></li>
              <li><Link to="/services" className="text-[#e2e8f0] hover:text-white">All Services</Link></li>
              <li><Link to="/contact" className="text-[#e2e8f0] hover:text-white">Contact</Link></li>
              <li><Link to="/policies" className="text-[#e2e8f0] hover:text-white">Policies</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#94a3b8]">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href="tel:+917479572862" className="inline-flex items-center gap-2 text-[#e2e8f0] hover:text-white">
                  <Phone className="h-4 w-4 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
                  +91 7479572862
                </a>
              </li>
              <li>
                <a href="mailto:pribhaytech@gmail.com" className="inline-flex items-center gap-2 break-all text-[#e2e8f0] hover:text-white">
                  <Mail className="h-4 w-4 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
                  pribhaytech@gmail.com
                </a>
              </li>
            </ul>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 border-b border-[#7dd3fc] pb-1 text-sm font-semibold text-white hover:border-white">
              Start a project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.08em] text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ROOTCODEAI. All rights reserved.</p>
          <p>Powered by Cumpasdost Private Limited</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
