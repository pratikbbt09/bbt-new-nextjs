"use client";

import { useEffect, useRef, useState } from "react";
import {
  LIMITS,
  SUBJECTS,
  sendContactForm,
  validateContact,
  validateContactField,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

// Anything matching this opens the popup (same list as your original script).
const TRIGGER_SELECTOR =
  ".quote-btn, .hero-button, .cta__btn, [data-contact-open]";

// ----- Genie effect settings -----
const STRIPS = 48; // more = smoother, fewer = faster
const DURATION = 750; // ms
const LAG_Y = 0.55; // vertical slide lag
const LAG_X = 1.1; // funnel (curve) lag

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

type Values = Record<ContactField, string> & { botcheck: string };
type Status = { type: "ok" | "err" | null; text: string };

const EMPTY: Values = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  botcheck: "",
};

function toFormData(values: Values) {
  const data = new FormData();
  for (const [k, v] of Object.entries(values)) data.append(k, v);
  return data;
}

export default function ContactPopup() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  /* ---------- form state ---------- */
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ type: null, text: "" });
  const [sending, setSending] = useState(false);

  // Update a field; if it currently shows an error, re-check it so the
  // message disappears as soon as the value becomes valid.
  function update(field: keyof Values, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (field !== "botcheck" && errors[field]) {
      setErrors((e) => ({ ...e, [field]: validateContactField(field, value) }));
    }
  }

  // Check a field when the user leaves it
  function touch(field: ContactField) {
    setErrors((e) => ({
      ...e,
      [field]: validateContactField(field, values[field]),
    }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;

    const data = toFormData(values);
    const next = validateContact(data);
    setErrors(next);

    const firstBad = Object.keys(next)[0];
    if (firstBad) {
      setStatus({ type: "err", text: "Please correct the highlighted fields." });
      const el = formRef.current?.elements.namedItem(firstBad);
      if (el instanceof HTMLElement) el.focus();
      return;
    }

    setStatus({ type: null, text: "" });
    setSending(true);
    try {
      await sendContactForm(data, "Contact popup");
      setStatus({ type: "ok", text: "Thanks! We’ll get back to you shortly." });
      setValues(EMPTY);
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

  // Props shared by every field: value, handlers, error state for styling + a11y
  const field = (name: ContactField) => ({
    name,
    value: values[name],
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => update(name, e.target.value),
    onBlur: () => touch(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `cp-err-${name}` : undefined,
  });
  const rowClass = (name: ContactField) =>
    `cp-field${errors[name] ? " has-error" : ""}`;
  const errorText = (name: ContactField) =>
    errors[name] ? (
      <p className="cp-error" id={`cp-err-${name}`}>
        {errors[name]}
      </p>
    ) : null;

  /* ---------- open / close + genie animation (DOM effect only) ---------- */
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const modal = overlay.querySelector<HTMLElement>(".cp-modal")!;
    const closeBtn = overlay.querySelector<HTMLButtonElement>("#cpClose")!;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lastFocus: HTMLElement | null = null;
    let originEl: Element | null = null; // the button that opened the popup
    let busy = false;
    let hideTimer: ReturnType<typeof setTimeout> | undefined;
    let rafId = 0;
    let genieWrap: HTMLElement | null = null;

    function getTarget() {
      const r = originEl && originEl.getBoundingClientRect();
      if (!r || (!r.width && !r.height)) {
        return { x: window.innerWidth / 2, y: window.innerHeight + 10, w: 80 };
      }
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
    }

    // dir: "in" = button -> popup (open), "out" = popup -> button (close)
    function genie(
      dir: "in" | "out",
      onReady: (() => void) | null,
      onDone: (() => void) | null,
    ) {
      const rect = modal.getBoundingClientRect();
      const tg = getTarget();
      const n = STRIPS;
      const sh = rect.height / n;
      const targetAbove = tg.y < rect.top + rect.height / 2;
      const halfW = Math.max(tg.w * 0.3, 14);

      // clone of the modal (without ids/names, with current input values)
      const tpl = modal.cloneNode(true) as HTMLElement;
      tpl.removeAttribute("id");
      tpl.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
      tpl.querySelectorAll("[for]").forEach((el) => el.removeAttribute("for"));
      tpl
        .querySelectorAll("[name]")
        .forEach((el) => el.removeAttribute("name"));
      const src = modal.querySelectorAll<
        HTMLInputElement | HTMLTextAreaElement
      >("input, textarea");
      tpl
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "input, textarea",
        )
        .forEach((el, i) => {
          if (el.tagName === "TEXTAREA") el.textContent = src[i].value;
          else el.setAttribute("value", src[i].value);
          el.tabIndex = -1;
        });
      const srcSelects = modal.querySelectorAll("select");
      tpl.querySelectorAll("select").forEach((el, i) => {
        el.querySelectorAll("option").forEach((o) => {
          o.toggleAttribute("selected", o.value === srcSelects[i].value);
        });
        el.tabIndex = -1;
      });
      tpl.style.width = rect.width + "px";
      tpl.style.height = rect.height + "px";

      const wrap = document.createElement("div");
      wrap.className = "cp-genie";
      wrap.setAttribute("aria-hidden", "true");
      const strips: HTMLElement[] = [];
      for (let i = 0; i < n; i++) {
        const s = document.createElement("div");
        s.className = "cp-genie__strip";
        s.style.left = rect.left + "px";
        s.style.top = rect.top + i * sh + "px";
        s.style.width = rect.width + "px";
        s.style.height = sh + "px";
        const c = tpl.cloneNode(true) as HTMLElement;
        c.style.top = -i * sh + "px";
        s.appendChild(c);
        wrap.appendChild(s);
        strips.push(s);
      }

      function render(p: number) {
        const Y: number[] = [];
        const L: number[] = [];
        const R: number[] = [];
        for (let k = 0; k <= n; k++) {
          const u = targetAbove ? k / n : 1 - k / n;
          const q = ease(clamp01(p * (1 + LAG_Y) - u * LAG_Y));
          const hh = ease(clamp01(p * (1 + LAG_X) - u * LAG_X));
          const y0 = rect.top + k * sh;
          Y[k] = y0 + (tg.y - y0) * q;
          L[k] = rect.left + (tg.x - halfW - rect.left) * hh;
          R[k] = rect.right + (tg.x + halfW - rect.right) * hh;
        }
        for (let j = 0; j < n; j++) {
          const top = Y[j];
          const bot = Y[j + 1];
          const l = (L[j] + L[j + 1]) / 2;
          const r = (R[j] + R[j + 1]) / 2;
          const sy = (Math.max(bot - top, 0) + 0.6) / sh;
          const sx = Math.max(r - l, 1) / rect.width;
          strips[j].style.transform =
            "translate(" +
            (l - rect.left) +
            "px," +
            (top - (rect.top + j * sh)) +
            "px) scale(" +
            sx +
            "," +
            sy +
            ")";
        }
        wrap.style.opacity = String(1 - ease(clamp01((p - 0.85) / 0.15)));
      }

      render(dir === "out" ? 0 : 1);
      document.body.appendChild(wrap);
      genieWrap = wrap;
      if (onReady) onReady();

      let start: number | null = null;
      function step(ts: number) {
        if (start === null) start = ts;
        const t = clamp01((ts - start) / DURATION);
        render(dir === "out" ? t : 1 - t);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          wrap.remove();
          genieWrap = null;
          if (onDone) onDone();
        }
      }
      rafId = requestAnimationFrame(step);
    }

    function open(trigger: Element | null) {
      if (busy) return;
      clearTimeout(hideTimer);
      lastFocus = document.activeElement as HTMLElement | null;
      originEl =
        trigger ||
        (lastFocus && lastFocus !== document.body ? lastFocus : null);

      overlay!.classList.add("is-open");
      overlay!.setAttribute("aria-hidden", "false");
      document.body.classList.add("cp-lock");
      overlay!.scrollTop = 0;

      if (reduce) {
        setTimeout(() => closeBtn.focus(), 300);
        return;
      }

      busy = true;
      overlay!.classList.add("cp-genie-run"); // hide modal while genie plays
      genie("in", null, () => {
        overlay!.classList.remove("cp-genie-run");
        busy = false;
        closeBtn.focus();
      });
    }

    function close() {
      if (busy || !overlay!.classList.contains("is-open")) return;

      function finish() {
        overlay!.classList.remove("is-open");
        overlay!.setAttribute("aria-hidden", "true");
        document.body.classList.remove("cp-lock");
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        busy = false;
        hideTimer = setTimeout(
          () => overlay!.classList.remove("cp-genie-run"),
          400,
        );
      }

      if (reduce) {
        finish();
        return;
      }

      busy = true;
      genie("out", () => overlay!.classList.add("cp-genie-run"), finish);
    }

    /* ---------- events ---------- */

    // Capture phase + preventDefault: runs BEFORE Next's <Link> navigation,
    // so "Get a Quote" etc. open the popup instead of going to /contact.
    const onTriggerClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const trigger = target && target.closest(TRIGGER_SELECTOR);
      if (!trigger || overlay.contains(trigger)) return;
      e.preventDefault();
      open(trigger);
    };
    const onOverlayClick = (e: MouseEvent) => {
      if (e.target === overlay) close();
    };
    const onKeydown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) close();
    };

    document.addEventListener("click", onTriggerClick, true);
    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", onOverlayClick);
    document.addEventListener("keydown", onKeydown);

    /* ---------- cleanup ---------- */
    return () => {
      document.removeEventListener("click", onTriggerClick, true);
      closeBtn.removeEventListener("click", close);
      overlay.removeEventListener("click", onOverlayClick);
      document.removeEventListener("keydown", onKeydown);
      clearTimeout(hideTimer);
      cancelAnimationFrame(rafId);
      if (genieWrap && genieWrap.parentNode) {
        genieWrap.parentNode.removeChild(genieWrap);
      }
      document.body.classList.remove("cp-lock");
      overlay.classList.remove("is-open", "cp-genie-run");
    };
  }, []);

  return (
    <div
      className="cp-overlay"
      ref={overlayRef}
      id="contactPopup"
      role="dialog"
      aria-modal="true"
      aria-label="Contact us"
      aria-hidden="true"
      data-lenis-prevent
    >
      <div className="cp-modal">
        <button
          type="button"
          className="cp-close"
          id="cpClose"
          aria-label="Close contact form"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
        <h2 className="cp-title">Contact Us</h2>
        <p className="cp-sub">
          Fill in the form and we’ll get back to you shortly.
        </p>
        <form className="cp-form" ref={formRef} noValidate onSubmit={onSubmit}>
          {/* Honeypot: hidden from people, filled in by spam bots */}
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ display: "none" }}
            value={values.botcheck}
            onChange={(e) => update("botcheck", e.target.value)}
          />
          <div className={rowClass("name")} data-required>
            <label className="cp-label" htmlFor="cpName">
              Name
            </label>
            <input
              className="cp-input"
              id="cpName"
              type="text"
              placeholder="Your name"
              maxLength={LIMITS.nameMax}
              autoComplete="name"
              {...field("name")}
            />
            {errorText("name")}
          </div>
          <div className={rowClass("email")} data-required>
            <label className="cp-label" htmlFor="cpEmail">
              Email
            </label>
            <input
              className="cp-input"
              id="cpEmail"
              type="email"
              placeholder="you@example.com"
              maxLength={LIMITS.emailMax}
              autoComplete="email"
              {...field("email")}
            />
            {errorText("email")}
          </div>
          <div className={rowClass("phone")}>
            <label className="cp-label" htmlFor="cpPhone">
              Phone
            </label>
            <input
              className="cp-input"
              id="cpPhone"
              type="tel"
              placeholder="+91 00000 00000"
              inputMode="tel"
              maxLength={LIMITS.phoneMax}
              autoComplete="tel"
              {...field("phone")}
            />
            {errorText("phone")}
          </div>
          <div className={rowClass("subject")} data-required>
            <label className="cp-label" htmlFor="cpSubject">
              Subject
            </label>
            <div className="cp-select-wrap">
              <select
                className="cp-input cp-select"
                id="cpSubject"
                {...field("subject")}
              >
                <option value="" disabled>
                  Select a subject
                </option>
                {SUBJECTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            {errorText("subject")}
          </div>
          <div className={rowClass("message")} data-required>
            <label className="cp-label" htmlFor="cpMsg">
              Message
            </label>
            <textarea
              className="cp-input cp-textarea"
              id="cpMsg"
              rows={4}
              placeholder="Tell us what you have in mind"
              maxLength={LIMITS.messageMax}
              {...field("message")}
            ></textarea>
            {errorText("message")}
          </div>
          <button type="submit" className="cp-submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
          <p
            className={`cp-status${status.type ? " " + status.type : ""}`}
            role="status"
            aria-live="polite"
          >
            {status.text}
          </p>
        </form>
      </div>
    </div>
  );
}
