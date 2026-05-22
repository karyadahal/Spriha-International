"use client";

import type { FormEvent } from "react";
import { useState } from "react";

type FormState = {
  fullName: string;
  email: string;
  contactNumber: string;
  message: string;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  contactNumber: "",
  message: "",
};

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [submitted, setSubmitted] = useState(false);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setFormState((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setFormState(initialState);
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-(--color-text)">
            Full Name
          </span>
          <input
            type="text"
            required
            value={formState.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            className="w-full rounded-xl border border-(--color-border) px-4 py-3 text-(--color-text) outline-none transition focus:ring-2 focus:ring-(--color-accent)"
            placeholder="Your full name"
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-(--color-text)">
            Email Address
          </span>
          <input
            type="email"
            required
            value={formState.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="w-full rounded-xl border border-(--color-border) px-4 py-3 text-(--color-text) outline-none transition focus:ring-2 focus:ring-(--color-accent)"
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-(--color-text)">
          Contact Number
        </span>
        <input
          type="tel"
          required
          value={formState.contactNumber}
          onChange={(event) => updateField("contactNumber", event.target.value)}
          className="w-full rounded-xl border border-(--color-border) px-4 py-3 text-(--color-text) outline-none transition focus:ring-2 focus:ring-(--color-accent)"
          placeholder="+977-98XXXXXXXX"
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-(--color-text)">
          Message
        </span>
        <textarea
          rows={5}
          value={formState.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="w-full rounded-xl border border-(--color-border) px-4 py-3 text-(--color-text) outline-none transition focus:ring-2 focus:ring-(--color-accent)"
          placeholder="Tell us about your requirement, product interest, or support request."
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full mt-4 items-center cursor-pointer justify-center rounded-full border border-(--color-border) bg-(--color-accent-light) px-6 py-3 text-sm font-semibold text-(--color-primary) shadow-sm transition hover:border-(--color-accent) hover:bg-[rgba(47,168,213,0.18)]"
      >
        Send Message
      </button>

      {submitted ? (
        <p className="rounded-2xl border border-[rgba(47,168,213,0.2)] bg-[rgba(232,245,251,0.65)] px-4 py-3 text-sm text-(--color-primary)">
          Thank you! We&apos;ll get back to you soon.
        </p>
      ) : null}
    </form>
  );
}
