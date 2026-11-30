"use client";

import { useState } from "react";
import { sendContactForm } from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = { type: "ok" | "err" | null; text: string };

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ type: null, text: "" });
  const [sending, setSending] = useState(false);

  const fieldClass = (name: string, extra = "") =>
    `cf__field${extra ? " " + extra : ""}${errors[name] ? " is-error" : ""}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    // Validate every [required] field (same rules as your original script)
    const next: Record<string, boolean> = {};
    form
      .querySelectorAll<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >("[required]")
      .forEach((el) => {
        next[el.name] =
          !el.value.trim() || (el.type === "email" && !EMAIL_RE.test(el.value));
      });
    setErrors(next);

    if (Object.values(next).some(Boolean)) {
      setStatus({
        type: "err",
        text: "Please fill all required fields correctly.",
      });
      return;
    }

    setSending(true);
    try {
      await sendContactForm(new FormData(form));
      setStatus({
        type: "ok",
        text: "Thank you! We’ll get back to you shortly.",
      });
      form.reset();
    } catch {
      setStatus({
        type: "err",
        text: "Something went wrong. Please try again.",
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

      <form className="cf__form" id="cfForm" noValidate onSubmit={onSubmit}>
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
              autoComplete="name"
            />
            <b>*</b>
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
              autoComplete="email"
            />
            <b>*</b>
          </label>

          <label className={fieldClass("phone")}>
            <svg viewBox="0 0 24 24">
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            </svg>
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              autoComplete="tel"
            />
          </label>

          <label className={fieldClass("subject", "cf__field--select")}>
            <svg viewBox="0 0 24 24">
              <path d="M3 12V4h8l10 10-8 8L3 12z" />
              <circle cx="7.5" cy="8.5" r="1.2" />
            </svg>
            <select name="subject" required defaultValue="">
              <option value="" disabled>
                Subject
              </option>
              <option>Website Development</option>
              <option>UI / UX Design</option>
              <option>Digital Marketing</option>
              <option>Other</option>
            </select>
            <b>*</b>
            <svg className="cf__chev" viewBox="0 0 24 24">
              <path d="M6 9l6 6 6-6" />
            </svg>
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
            ></textarea>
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