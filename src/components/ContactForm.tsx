"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-gold/30 bg-white p-8 text-center shadow-xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20">
          <svg className="h-7 w-7 text-gold" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </div>
        <h3 className="mt-4 text-xl font-bold text-navy">Thank You!</h3>
        <p className="mt-2 text-gray-600">
          We&apos;ve received your request and will be in touch shortly with your
          free quote.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-navy">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-3 text-navy-dark outline-none transition-shadow focus:border-navy focus:ring-2 focus:ring-navy/20"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-3 text-navy-dark outline-none transition-shadow focus:border-navy focus:ring-2 focus:ring-navy/20"
            placeholder="(318) 555-0123"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="email" className="block text-sm font-semibold text-navy">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-3 text-navy-dark outline-none transition-shadow focus:border-navy focus:ring-2 focus:ring-navy/20"
            placeholder="you@email.com"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className="block text-sm font-semibold text-navy">
            Service Needed
          </label>
          <select
            id="service"
            name="service"
            required
            className="mt-1.5 w-full rounded-lg border border-gray-200 px-4 py-3 text-navy-dark outline-none transition-shadow focus:border-navy focus:ring-2 focus:ring-navy/20"
          >
            <option value="">Select a service</option>
            <option value="ac-repair">AC Repair & Replacement</option>
            <option value="heating">Heating Repair & Replacement</option>
            <option value="maintenance">HVAC Maintenance</option>
            <option value="installation">HVAC Installation</option>
            <option value="residential">Residential HVAC</option>
            <option value="commercial">Commercial HVAC</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="block text-sm font-semibold text-navy">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="mt-1.5 w-full resize-none rounded-lg border border-gray-200 px-4 py-3 text-navy-dark outline-none transition-shadow focus:border-navy focus:ring-2 focus:ring-navy/20"
            placeholder="Tell us about your HVAC needs..."
          />
        </div>
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-lg bg-brand-red py-3.5 text-base font-bold text-white shadow-lg shadow-brand-red/25 transition-all hover:bg-brand-red-dark hover:shadow-brand-red/40"
      >
        Request My Free Quote
      </button>
    </form>
  );
}
