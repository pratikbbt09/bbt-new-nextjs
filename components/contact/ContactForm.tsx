"use client";

import { useState } from "react";
import {
  LIMITS,
  SUBJECTS,
  isContactField,
  sendContactForm,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

type Status = { type: "ok" | "err" | null; text: string };
type FieldEl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export default function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ type: null, text: "" });
  const [sending, setSending] = useState(false);

  const fieldClass = (name: ContactField, extra = "") =>
    `cf__field${extra ? " " + extra : ""}${errors[name] ? " is-error" : ""}`;

  // Props that wire an input to its error message (for screen readers too)
  const a11y = (name: ContactField) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cf-err-${name}` : undefined,
  });

  const errorText = (name: ContactField) =>
    errors[name] ? (
      <span className="cf__err" id={`cf-err-${name}`}>
        {errors[name]}
      </span>
    ) : null;

  function setFieldError(el: FieldEl) {
    if (!isContactField(el.name)) return;
    const name = el.name;
    const msg = validateContactField(name, el.value);
    setErrors((prev) =>
      prev[name] === msg ? prev : { ...prev, [name]: msg },
    );
  }

  // Check a field when the user leaves it
  function onBlur(e: React.FocusEvent<HTMLFormElement>) {
    setFieldError(e.target as EventTarget as FieldEl);
  }

  // While a field shows an error, re-check it as the user types so it clears once fixed
  function onChange(e: React.ChangeEvent<HTMLFormElement>) {
    const el = e.target as EventTarget as FieldEl;
    if (isContactField(el.name) && errors[el.name]) setFieldError(el);
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    const next = validateContact(data);
    setErrors(next);

    const firstBad = Object.keys(next)[0];
    if (firstBad) {
      setStatus({
        type: "err",
        text: "Please correct the highlighted fields.",
      });
      form.querySelector<FieldEl>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    setStatus({ type: null, text: "" });
    setSending(true);
    try {
      await sendContactForm(data, "Contact page");
      setStatus({
        type: "ok",
        text: "Thank you! We’ll get back to you shortly.",
      });
      form.reset();
      setErrors({});
    } catch (err) {
      console.error(err);
      setStatus({
        type: "err",
        text: "Something went wrong. Please try again, or email us at info@bytebrilliancetech.com.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="cf__card">
      <div className="cf__badge">
        <svg viewBox="0 0 24 24">
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="M4 7.5l8 6 8-6" />
        </svg>
      </div>

      <h3 className="cf__title">Send Us a Message</h3>
      <span className="cf__bar"></span>

      <form
        className="cf__form"
        id="cfForm"
        noValidate
        onSubmit={onSubmit}
        onBlur={onBlur}
        onChange={onChange}
      >
        {/* Honeypot: hidden from people, filled in by spam bots */}
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />
        <div className="cf__grid">
          <label className={fieldClass("name")}>
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              maxLength={LIMITS.nameMax}
              autoComplete="name"
              {...a11y("name")}
            />
            <b>*</b>
            {errorText("name")}
          </label>

          <label className={fieldClass("email")}>
            <svg viewBox="0 0 24 24">
              <rect x="3" y="5" width="18" height="14" rx="2.5" />
              <path d="M4 7.5l8 6 8-6" />
            </svg>
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              maxLength={LIMITS.emailMax}
              autoComplete="email"
              {...a11y("email")}
            />
            <b>*</b>
            {errorText("email")}
          </label>

          <label className={fieldClass("phone")}>
            <svg viewBox="0 0 24 24">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              inputMode="tel"
              maxLength={LIMITS.phoneMax}
              autoComplete="tel"
              {...a11y("phone")}
            />
            {errorText("phone")}
          </label>

          <label className={fieldClass("subject", "cf__field--select")}>
            <svg viewBox="0 0 24 24">
              <path d="M3 12V4h8l10 10-8 8L3 12z" />
              <circle cx="7.5" cy="8.5" r="1.2" />
            </svg>
            <select
              name="subject"
              required
              defaultValue=""
              {...a11y("subject")}
            >
              <option value="" disabled>
                Subject
              </option>
              {SUBJECTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <b>*</b>
            <svg className="cf__chev" viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
            {errorText("subject")}
          </label>

          <label className={fieldClass("message", "cf__field--area")}>
            <span className="cf__areahead">
              <svg viewBox="0 0 24 24">
                <path d="M4 5h16v11H9l-5 4V5z" />
                <path d="M8 9h8M8 12h5" />
              </svg>
              Your Message <b>*</b>
            </span>
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your project, requirement, or idea..."
              required
              maxLength={LIMITS.messageMax}
              {...a11y("message")}
            ></textarea>
            {errorText("message")}
          </label>
        </div>

        <button type="submit" className="cf__btn" disabled={sending}>
          {sending ? "Sending..." : "Send Message"}
          <svg viewBox="0 0 24 24">
            <path d="M21 3L3 10.5l7 2.5 2.5 7L21 3z" />
            <path d="M21 3L10 13" />
          </svg>
        </button>

        <p
          className={`cf__status${status.type ? " " + status.type : ""}`}
          id="cfStatus"
          role="status"
          aria-live="polite"
        >
          {status.text}
        </p>
      </form>
    </div>
  );
}
