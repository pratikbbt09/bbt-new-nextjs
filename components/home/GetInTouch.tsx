"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ---------- SETTINGS: tweak here ---------- */
const CONFIG = {
  scrub: 0.6,
  start: "top bottom",
  end: "bottom bottom",

  // START STATE
  startHeightK: 1,
  startFontK: 0.7,
  startWidths: { violet: 39, lime: 48.5, red: 58 },
};

export default function GetInTouch() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cta = wrap?.querySelector<HTMLElement>(".touch__link");
    if (!wrap || !cta) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const root = document.documentElement;
    const rootNum = (name: string) =>
      parseFloat(getComputedStyle(root).getPropertyValue(name));

    let cancelled = false;

    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap
        .timeline({
          scrollTrigger: {
            trigger: wrap,
            start: CONFIG.start,
            end: CONFIG.end,
            scrub: CONFIG.scrub,
            invalidateOnRefresh: true,
          },
          defaults: { ease: "none" },
        })
        .fromTo(
          cta,
          {
            "--k": CONFIG.startHeightK,
            "--fk": CONFIG.startFontK,
            "--violet-p": CONFIG.startWidths.violet,
            "--lime-p": CONFIG.startWidths.lime,
            "--red-p": CONFIG.startWidths.red,
            y: 0,
          },
          {
            "--k": 1,
            "--fk": 1,
            "--violet-p": () => rootNum("--violet-p"),
            "--lime-p": () => rootNum("--lime-p"),
            "--red-p": () => rootNum("--red-p"),
            y: 0,
          },
          0,
        );
    }, wrap);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <div className="page-content">
      <div className="touch" ref={wrapRef}>
        <button
          className="touch__link"
          aria-label="Get in touch"
          data-contact-open
        >
          <span className="touch__pill touch__pill--red"></span>
          <span className="touch__pill touch__pill--lime"></span>
          <span className="touch__pill touch__pill--violet"></span>
          <span className="touch__text">Get In Touch</span>
        </button>
      </div>
    </div>
  );
}