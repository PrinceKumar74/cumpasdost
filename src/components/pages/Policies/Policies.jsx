import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const contactText = 'If you have any questions or concerns about our policies, please contact us at';

const policySections = [
  {
    id: 'introduction',
    name: 'Introduction',
    title: 'Privacy Policy & Terms',
    paragraphs: [
      'These Terms and Conditions ("Terms") govern the use of the website and services provided by ROOTCODEAI. By accessing or using our website and services, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, please refrain from using our website and services.',
    ],
  },
  {
    id: 'services',
    name: 'Service Provided',
    title: 'Services',
    paragraphs: [
      'ROOTCODEAI offers a comprehensive range of digital marketing services, including but not limited to:',
    ],
    list: [
      'Website Development',
      'Digital Marketing Services',
      'Advertising Campaigns',
      'Content Writing & Copywriting',
      'Designing & Branding',
    ],
    closing: 'Each service is subject to specific terms outlined in separate agreements, and we tailor our services to meet the unique needs of our clients.',
  },
  {
    id: 'responsibilities',
    name: 'Client Responsibility',
    title: 'Client Responsibilities',
    paragraphs: ['To ensure the successful execution of services, Clients agree to:'],
    list: [
      'Provide accurate and complete information necessary for us to perform our obligations.',
      'Grant access to platforms, websites, or any required third-party accounts, where applicable.',
      'Cooperate with us in a timely manner to avoid any delays in project execution.',
    ],
    closing: 'Failure to provide the required materials or information in a timely manner may result in delays, and we will not be held responsible for such delays.',
  },
  {
    id: 'payment',
    name: 'Payment Terms',
    title: 'Payment Terms',
    paragraphs: [
      'All payments for services rendered by ROOTCODEAI are due according to the terms outlined in the individual service agreement or invoice. Payments must be made in full or as agreed, and failure to make timely payments may result in a suspension of services. Prices are subject to change, and you will be notified in advance of any price adjustments.',
    ],
  },
  {
    id: 'confidentiality',
    name: 'Confidentiality',
    title: 'Confidentiality',
    paragraphs: [
      'ROOTCODEAI is committed to maintaining the confidentiality of all client information. We will not disclose or share any sensitive or proprietary information without your consent, except where required by law. Both parties agree to maintain confidentiality regarding all aspects of the services and deliverables.',
    ],
  },
  {
    id: 'property',
    name: 'Intellectual Property',
    title: 'Intellectual Property',
    paragraphs: [
      "Upon full payment for services, the Client will retain ownership of the final deliverables, including but not limited to designs, content, and digital assets, unless otherwise agreed upon in writing. However, ROOTCODEAI retains the right to use the Client's project for portfolio purposes or marketing materials, unless explicitly stated otherwise in the agreement.",
    ],
  },
  {
    id: 'liability',
    name: 'Limitation of Liability',
    title: 'Limitation of Liability',
    paragraphs: [
      'While we strive to deliver exceptional services, ROOTCODEAI does not guarantee specific outcomes, such as increased traffic, sales, or rankings, as results depend on various factors outside our control.',
      'Our liability for any claims arising out of the use of our services is limited to the total amount paid for the service that gave rise to the claim. We are not responsible for any indirect, incidental, or consequential damages.',
    ],
  },
  {
    id: 'termination',
    name: 'Termination',
    title: 'Termination',
    paragraphs: [
      'Both parties may terminate the agreement at any time with written notice. In the event of termination, the Client agrees to pay for all work completed up to the termination date.',
      'ROOTCODEAI reserves the right to terminate services immediately if the Client breaches any material term of the agreement.',
    ],
  },
  {
    id: 'amendments',
    name: 'Amendments',
    title: 'Amendments to Terms',
    paragraphs: [
      'ROOTCODEAI reserves the right to modify or update these Terms at any time. The revised Terms will be posted on our website and will become effective upon publication. Clients are encouraged to review these Terms periodically to stay informed of any changes.',
    ],
  },
  {
    id: 'law',
    name: 'Governing Law',
    title: 'Governing Law',
    paragraphs: [
      'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from the use of our services or these Terms shall be resolved in the competent courts of India, and both parties submit to the exclusive jurisdiction of such courts.',
    ],
  },
];

const PoliciesPage = () => {
  const [activeTab, setActiveTab] = useState(policySections[0].id);

  useEffect(() => {
    const hash = window.location.hash.substring(1);
    if (hash && policySections.some((tab) => tab.id === hash)) {
      setActiveTab(hash);
    }
  }, []);

  const active = policySections.find((tab) => tab.id === activeTab) ?? policySections[0];

  return (
    <div className="bg-[var(--rc-paper)]">
      <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
        <div className="rc-container py-16 lg:py-20">
          <p className="rc-eyebrow">Policies / Legal</p>
          <h1 className="rc-display mt-6 text-[clamp(2.5rem,5vw,4rem)]">Our policies</h1>
          <p className="rc-lead mt-6">
            Clear terms covering how we work together, from scope and responsibilities to confidentiality and payment.
          </p>
        </div>
      </section>

      <section className="rc-section">
        <div className="rc-container grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <h2 className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
              Sections
            </h2>
            <nav className="mt-5 flex flex-col border-t border-[var(--rc-border)]" role="tablist" aria-label="Policy sections">
              {policySections.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b border-[var(--rc-border)] px-4 py-3 text-left text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-l-2 border-l-[var(--rc-accent)] bg-[var(--rc-subtle)] text-[var(--rc-ink)]'
                      : 'text-[var(--rc-text-secondary)] hover:bg-[var(--rc-subtle)] hover:text-[var(--rc-ink)]'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </nav>
          </aside>

          <article
            role="tabpanel"
            className="border border-[var(--rc-border)] bg-[var(--rc-surface)] p-8 sm:p-12 lg:col-span-9"
          >
            <p className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.14em] text-[var(--rc-accent)]">
              {active.name}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-[var(--rc-ink)]">{active.title}</h2>

            <div className="mt-8 max-w-3xl space-y-5 text-[15px] leading-relaxed text-[var(--rc-text-secondary)]">
              {active.paragraphs.map((text) => <p key={text}>{text}</p>)}
              {active.list && (
                <ul className="list-disc space-y-2 pl-6">
                  {active.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
              {active.closing && <p>{active.closing}</p>}
            </div>

            <div className="mt-12 border-t border-[var(--rc-border)] pt-8">
              <h3 className="text-lg font-semibold text-[var(--rc-ink)]">Contact Us</h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--rc-text-secondary)]">
                {contactText}{' '}
                <a href="mailto:info@rootcodeai.com" className="font-medium text-[var(--rc-accent)] underline underline-offset-2">
                  info@rootcodeai.com
                </a>{' '}
                or call us at <a href="tel:+917479572862" className="font-medium text-[var(--rc-ink)]">+91 7479572862</a>.
              </p>
              <Link to="/contact" className="rc-link-arrow mt-6">
                Send an enquiry
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default PoliciesPage;
