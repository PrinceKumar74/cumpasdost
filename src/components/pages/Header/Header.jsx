import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../../assets/logo/logo.png';

const serviceLinks = [
  { to: '/services/web-development', label: 'Web Development', note: 'Applications & platforms' },
  { to: '/services/ui-ux-design', label: 'UI/UX Design', note: 'Interfaces & brand systems' },
  { to: '/services/digital-marketing', label: 'Digital Marketing', note: 'Growth & performance' },
  { to: '/services/seo', label: 'SEO', note: 'Organic visibility' },
];

const navLinkClass = ({ isActive }) =>
  `relative inline-flex h-[72px] items-center text-sm font-medium transition-colors ${
    isActive ? 'text-[var(--rc-ink)]' : 'text-[var(--rc-text-secondary)] hover:text-[var(--rc-ink)]'
  } after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--rc-accent)] after:transition-opacity ${
    isActive ? 'after:opacity-100' : 'after:opacity-0'
  }`;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const servicesRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3" aria-label="ROOTCODEAI — Home">
          <img src={logo} alt="" className="h-9 w-9 object-contain" />
          <span className="font-[var(--rc-font-display)] text-[19px] font-bold tracking-[-0.03em] text-[var(--rc-ink)]">
            ROOTCODE<span className="text-[var(--rc-accent)]">AI</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/about" className={navLinkClass}>About</NavLink>

          <div ref={servicesRef} className="relative">
            <button
              type="button"
              aria-expanded={isServicesOpen}
              aria-haspopup="true"
              aria-controls="services-menu"
              onClick={() => setIsServicesOpen((v) => !v)}
              className={`relative inline-flex h-[72px] items-center gap-1.5 text-sm font-medium transition-colors ${
                isServicesActive ? 'text-[var(--rc-ink)]' : 'text-[var(--rc-text-secondary)] hover:text-[var(--rc-ink)]'
              } after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[var(--rc-accent)] after:transition-opacity ${
                isServicesActive ? 'after:opacity-100' : 'after:opacity-0'
              }`}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            {isServicesOpen && (
              <div
                id="services-menu"
                className="absolute left-0 top-[72px] w-[320px] border border-[var(--rc-border)] bg-[var(--rc-surface)]"
              >
                <div className="border-b border-[var(--rc-border)] px-5 py-3 font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
                  Services
                </div>
                <div className="p-2">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-3 transition-colors hover:bg-[var(--rc-subtle)]"
                    >
                      <span className="block text-sm font-semibold text-[var(--rc-ink)]">{item.label}</span>
                      <span className="mt-0.5 block text-xs text-[var(--rc-text-muted)]">{item.note}</span>
                    </Link>
                  ))}
                </div>
                <Link
                  to="/services"
                  className="flex items-center justify-between border-t border-[var(--rc-border)] px-5 py-3 text-sm font-semibold text-[var(--rc-accent)] hover:bg-[var(--rc-subtle)]"
                >
                  All services <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/ai" className={navLinkClass}>AI Solutions</NavLink>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <NavLink
            to="/contact"
            className="rc-btn rc-btn-primary"
          >
            Schedule a Call
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setIsMenuOpen((v) => !v)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 items-center justify-center border border-[var(--rc-border)] text-[var(--rc-ink)] lg:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-[var(--rc-border)] bg-[var(--rc-surface)] lg:hidden">
          <nav className="rc-container py-4" aria-label="Mobile">
            <div className="flex flex-col divide-y divide-[var(--rc-border)]">
              <NavLink to="/" end className="py-3 text-base font-semibold text-[var(--rc-ink)]">Home</NavLink>
              <NavLink to="/about" className="py-3 text-base font-semibold text-[var(--rc-ink)]">About</NavLink>
              <div className="py-3">
                <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">Services</p>
                <div className="mt-2 grid gap-1">
                  {serviceLinks.map((item) => (
                    <Link key={item.to} to={item.to} className="py-2 text-sm font-medium text-[var(--rc-text-secondary)] hover:text-[var(--rc-accent)]">
                      {item.label}
                    </Link>
                  ))}
                  <Link to="/services" className="py-2 text-sm font-semibold text-[var(--rc-accent)]">All services</Link>
                </div>
              </div>
              <NavLink to="/ai" className="py-3 text-base font-semibold text-[var(--rc-ink)]">AI Solutions</NavLink>
            </div>
            <Link to="/contact" className="rc-btn rc-btn-primary mt-5 w-full">
              Schedule a Call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
