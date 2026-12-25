import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    message: "",
    agree: false,
  });

  const [status, setStatus] = useState({ type: "", text: "" });
  const [isLoading, setIsLoading] = useState(false);
  const errorSummaryRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (!formData.agree) {
      setStatus({ type: "error", text: "Please agree to the privacy policy before submitting." });
      errorSummaryRef.current?.focus();
      return;
    }

    setIsLoading(true);

    const templateParams = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      user_name: `${formData.firstName} ${formData.lastName}`,
      user_email: formData.email,
      phone_number: formData.phoneNumber,
      user_phone: formData.phoneNumber,
      message: formData.message,
    };

    emailjs
      .send("service_j9ku9wv", "template_8ghlfor", templateParams, "AP0vkuX7KZDZIzWyo")
      .then(() => {
        window.trackFormSuccess?.();
        setStatus({ type: "success", text: "Your message has been sent. We will get back to you shortly." });
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phoneNumber: "",
          message: "",
          agree: false,
        });
      })
      .catch(() => {
        setStatus({ type: "error", text: "We could not send your message. Please try again or email us directly." });
        errorSummaryRef.current?.focus();
      })
      .finally(() => setIsLoading(false));
  };

  const fieldClass = "rc-input";
  const labelClass = "mb-2 block font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--rc-text-secondary)]";

  return (
    <div className="bg-[var(--rc-paper)]">
      <section className="border-b border-[var(--rc-border)] bg-[var(--rc-surface)]">
        <div className="rc-container py-16 lg:py-24">
          <p className="rc-eyebrow">Contact / Start a project</p>
          <h1 className="rc-display mt-6 max-w-3xl text-[clamp(2.5rem,5vw,4rem)]">Tell us what you are working on.</h1>
          <p className="rc-lead mt-6">
            Share a short brief and we will come back with a clear next step — scope, timeline, and a straightforward conversation.
          </p>
        </div>
      </section>

      <section className="rc-section">
        <div className="rc-container grid gap-12 lg:grid-cols-12">
          {/* Direct details */}
          <div className="lg:col-span-4">
            <h2 className="font-[var(--rc-font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--rc-text-muted)]">
              Direct contact
            </h2>
            <dl className="mt-6 divide-y divide-[var(--rc-border)] border-y border-[var(--rc-border)]">
              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-medium text-[var(--rc-text-muted)]">
                  <Phone className="h-4 w-4" aria-hidden="true" /> Phone
                </dt>
                <dd className="mt-2">
                  <a href="tel:+917479572862" className="text-base font-semibold text-[var(--rc-ink)] hover:text-[var(--rc-accent)]">
                    +91 7479572862
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="flex items-center gap-2 text-xs font-medium text-[var(--rc-text-muted)]">
                  <Mail className="h-4 w-4" aria-hidden="true" /> Email
                </dt>
                <dd className="mt-2 break-all">
                  <a href="mailto:pribhaytech@gmail.com" className="text-base font-semibold text-[var(--rc-ink)] hover:text-[var(--rc-accent)]">
                    pribhaytech@gmail.com
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[var(--rc-text-secondary)]">
              Prefer a quick message? Reach the same team on WhatsApp at +91 7479572862.
            </p>
          </div>

          {/* Form */}
          <div className="border border-[var(--rc-border)] bg-[var(--rc-surface)] p-6 sm:p-10 lg:col-span-8">
            <h2 className="text-2xl font-semibold text-[var(--rc-ink)]">Project enquiry</h2>
            <p className="mt-2 text-sm text-[var(--rc-text-muted)]">All fields marked * are required.</p>

            <form onSubmit={handleSubmit} noValidate={false} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClass}>First name *</label>
                  <input id="firstName" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} required className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>Last name *</label>
                  <input id="lastName" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} required className={fieldClass} />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelClass}>Email *</label>
                  <input id="email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} required className={fieldClass} />
                </div>
                <div>
                  <label htmlFor="phoneNumber" className={labelClass}>Phone number *</label>
                  <input id="phoneNumber" name="phoneNumber" type="tel" autoComplete="tel" value={formData.phoneNumber} onChange={handleChange} required className={fieldClass} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Your message *</label>
                <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required className={`${fieldClass} resize-y`} />
              </div>

              <label className="flex items-start gap-3 text-sm text-[var(--rc-text-secondary)]">
                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--rc-accent)]"
                />
                <span>I agree to the <Link to="/policies" className="font-medium text-[var(--rc-accent)] underline underline-offset-2">privacy policy</Link> *</span>
              </label>

              {status.text && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role={status.type === "error" ? "alert" : "status"}
                  className={`border-l-2 px-4 py-3 text-sm ${
                    status.type === "error"
                      ? "border-[var(--rc-danger)] bg-red-50 text-[var(--rc-danger)]"
                      : "border-[var(--rc-success)] bg-emerald-50 text-[var(--rc-success)]"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <button type="submit" disabled={isLoading} className="rc-btn rc-btn-primary w-full sm:w-auto">
                {isLoading ? "Sending..." : "Send message"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
