"use client";

import { useEffect, useRef } from "react";
import { CONTACT_ENDPOINT } from "@/lib/contact";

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

export default function ContactPopup() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const modal = overlay.querySelector<HTMLElement>(".cp-modal")!;
    const form = overlay.querySelector<HTMLFormElement>("#cpForm")!;
    const statusEl = overlay.querySelector<HTMLElement>("#cpStatus")!;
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
          wrap.parentNode && wrap.parentNode.removeChild(wrap);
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

    /* ---------- submit ---------- */
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      statusEl.className = "cp-status";
      statusEl.textContent = "";

      let ok = true;
      form
        .querySelectorAll(".cp-field")
        .forEach((r) => r.classList.remove("has-error"));

      form.querySelectorAll<HTMLElement>("[data-required]").forEach((row) => {
        const input = row.querySelector<HTMLInputElement>("input")!;
        const val = input.value.trim();
        const bad =
          !val ||
          (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
        if (bad) {
          row.classList.add("has-error");
          ok = false;
        }
      });

      if (!ok) {
        statusEl.classList.add("err");
        statusEl.textContent = "Please fill your name and a valid email.";
        return;
      }

      const btn = form.querySelector<HTMLButtonElement>(".cp-submit")!;
      btn.disabled = true;

      const data = new FormData(form);
      const send: Promise<{ ok: boolean }> = CONTACT_ENDPOINT
        ? fetch(CONTACT_ENDPOINT, {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          })
        : Promise.resolve({ ok: true });

      send
        .then((res) => {
          if (!res.ok) throw new Error("fail");
          statusEl.classList.add("ok");
          statusEl.textContent = "Thanks! We’ll get back to you shortly.";
          form.reset();
        })
        .catch(() => {
          statusEl.classList.add("err");
          statusEl.textContent = "Something went wrong. Please try again.";
        })
        .then(() => {
          btn.disabled = false;
        });
    };
    form.addEventListener("submit", onSubmit);

    /* ---------- cleanup ---------- */
    return () => {
      document.removeEventListener("click", onTriggerClick, true);
      closeBtn.removeEventListener("click", close);
      overlay.removeEventListener("click", onOverlayClick);
      document.removeEventListener("keydown", onKeydown);
      form.removeEventListener("submit", onSubmit);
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
        <form className="cp-form" id="cpForm" noValidate>
          <div className="cp-field" data-required>
            <label className="cp-label" htmlFor="cpName">
              Name
            </label>
            <input
              className="cp-input"
              id="cpName"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
            />
          </div>
          <div className="cp-field" data-required>
            <label className="cp-label" htmlFor="cpEmail">
              Email
            </label>
            <input
              className="cp-input"
              id="cpEmail"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </div>
          <div className="cp-field">
            <label className="cp-label" htmlFor="cpPhone">
              Phone
            </label>
            <input
              className="cp-input"
              id="cpPhone"
              name="phone"
              type="tel"
              placeholder="+91 00000 00000"
              autoComplete="tel"
            />
          </div>
          <div className="cp-field">
            <label className="cp-label" htmlFor="cpMsg">
              Message
            </label>
            <textarea
              className="cp-input cp-textarea"
              id="cpMsg"
              name="message"
              rows={4}
              placeholder="Tell us what you have in mind"
            ></textarea>
          </div>
          <button type="submit" className="cp-submit">
            Send Message
          </button>
          <p
            className="cp-status"
            id="cpStatus"
            role="status"
            aria-live="polite"
          ></p>
        </form>
      </div>
    </div>
  );
}