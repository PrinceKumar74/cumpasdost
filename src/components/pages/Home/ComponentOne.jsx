import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const capabilities = [
  { no: "01", title: "Web Development", note: "Fast, maintainable applications", to: "/services/web-development" },
  { no: "02", title: "UI/UX Design", note: "Clear, conversion-led interfaces", to: "/services/ui-ux-design" },
  { no: "03", title: "Digital Marketing", note: "Measurable acquisition & ROI", to: "/services/digital-marketing" },
  { no: "04", title: "SEO", note: "Durable organic visibility", to: "/services/seo" },
  { no: "05", title: "AI Solutions", note: "Practical workflow automation", to: "/ai" },
];

const ComponentOne = () => {
  const navigate = useNavigate();

  const handlePrimary = () => {
    window.trackCTA && window.trackCTA();
    window.metaCTA && window.metaCTA();
    navigate("/contact");
  };

  return (
    <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
      <div className="rc-container">
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-16 lg:py-24">
          {/* Left: editorial headline */}
          <div className="lg:col-span-7">
            <p className="rc-eyebrow">01 / Full-service digital agency</p>
            <h1 className="rc-display mt-8 max-w-3xl text-[clamp(2.5rem,5vw,4.25rem)]">
              Digital work built to be useful, durable, and measurable.
            </h1>
            <p className="rc-lead mt-8">
              ROOTCODEAI partners with growing businesses on web design, engineering, search, and performance marketing — delivered with clear strategy, honest reporting, and attention to detail.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={handlePrimary} className="rc-btn rc-btn-primary">
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link to="/services" className="rc-btn rc-btn-secondary">
                Explore our services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-6 font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.1em] text-[var(--rc-text-muted)]">
              Strategy-led · Built for performance · Direct communication
            </p>
          </div>

          {/* Right: structured capability index */}
          <div className="lg:col-span-5">
            <div className="border border-[var(--rc-border)]">
              <div className="flex items-center justify-between border-b border-[var(--rc-border)] bg-[var(--rc-subtle)] px-6 py-4">
                <span className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
                  Capabilities
                </span>
                <span className="font-[var(--rc-font-mono)] text-[11px] text-[var(--rc-text-muted)]">05</span>
              </div>
              <ul className="divide-y divide-[var(--rc-border)]">
                {capabilities.map((item) => (
                  <li key={item.no}>
                    <Link
                      to={item.to}
                      className="group flex items-start gap-5 px-6 py-5 transition-colors hover:bg-[var(--rc-subtle)]"
                    >
                      <span className="mt-1 font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{item.no}</span>
                      <span className="flex-1">
                        <span className="block text-[15px] font-semibold text-[var(--rc-ink)]">{item.title}</span>
                        <span className="mt-1 block text-xs text-[var(--rc-text-muted)]">{item.note}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--rc-text-muted)] transition-colors group-hover:text-[var(--rc-accent)]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom discipline strip */}
      <div className="border-t border-[var(--rc-border)] bg-[var(--rc-subtle)]">
        <div className="rc-container grid divide-y divide-[var(--rc-border)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            { no: "A", title: "Strategy first", text: "Clear scope, priorities, and success measures before we build." },
            { no: "B", title: "Built to last", text: "Maintainable code and design systems your team can extend." },
            { no: "C", title: "Transparent reporting", text: "Straightforward updates tied to outcomes, not vanity metrics." },
          ].map((item) => (
            <div key={item.no} className="flex gap-4 px-0 py-7 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <span className="font-[var(--rc-font-mono)] text-xs text-[var(--rc-accent)]">{item.no}</span>
              <div>
                <h2 className="text-base font-semibold text-[var(--rc-ink)]">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--rc-text-secondary)]">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ComponentOne;
