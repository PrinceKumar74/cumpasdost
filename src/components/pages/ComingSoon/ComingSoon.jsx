import React, { useEffect, useState } from "react";

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    const target = targetDate.getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (/\S+@\S+\.\S+/.test(email)) {
      setStatus("You're on the list. We will be in touch when we launch.");
      setEmail("");
    } else {
      setStatus("Please enter a valid email.");
    }
  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[var(--rc-paper)] px-4 py-16">
      <div className="w-full max-w-xl border border-[var(--rc-border)] bg-[var(--rc-surface)] p-8 sm:p-12">
        <p className="rc-eyebrow">Coming soon</p>
        <h1 className="rc-display mt-6 text-[clamp(2rem,4vw,3rem)]">We’re launching soon</h1>
        <p className="rc-lead mt-4">Sign up to get notified when we go live.</p>

        <dl className="mt-10 grid grid-cols-4 divide-x divide-[var(--rc-border)] border-y border-[var(--rc-border)]">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Minutes", value: timeLeft.minutes },
            { label: "Seconds", value: timeLeft.seconds },
          ].map((item) => (
            <div key={item.label} className="py-6 text-center">
              <dt className="font-[var(--rc-font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--rc-text-muted)]">
                {item.label}
              </dt>
              <dd className="mt-2 font-[var(--rc-font-display)] text-3xl font-semibold text-[var(--rc-ink)]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="notify-email" className="sr-only">Email address</label>
            <input
              id="notify-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rc-input"
              required
            />
          </div>
          <button type="submit" className="rc-btn rc-btn-primary shrink-0">
            Notify me
          </button>
        </form>

        {status && <p className="mt-4 text-sm text-[var(--rc-text-secondary)]" role="status">{status}</p>}
      </div>
    </main>
  );
}
