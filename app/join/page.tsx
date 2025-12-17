"use client";

import { useState } from "react";

export default function JoinPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="section-shell py-12 space-y-6 max-w-2xl">
      <div className="card p-6 bg-white/90 space-y-3">
        <p className="text-xs uppercase tracking-wide text-charcoal/60">Waitlist</p>
        <h1 className="text-3xl font-semibold text-charcoal">Join the NomadNest community</h1>
        <p className="text-sm text-charcoal/80">
          Drop your email to hear about upcoming openings, city launches, and private community events. Frontend-only demo.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <label className="text-sm text-charcoal">
            <span className="text-xs uppercase tracking-wide text-charcoal/60">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 rounded-xl border border-sand bg-white px-3 py-3 focus:outline-none focus:ring-2 focus:ring-accent/60"
              placeholder="you@remotecompany.com"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-charcoal text-white px-4 py-3 text-sm font-semibold hover:bg-charcoal/90 transition-colors"
          >
            Request to Join
          </button>
          {submitted && (
            <p className="text-sm text-accent font-semibold">Got it! We&apos;ll be in touch with launch dates.</p>
          )}
        </form>
      </div>
    </div>
  );
}

