"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

type Slide = {
  lines: string[]; // each entry is one line of the heading
  href: string;
  bg: string;
};

const slides: Slide[] = [
  {
    lines: ["UI/UX Design"],
    href: "/portfolio/uiux",
    bg: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000",
  },
  {
    lines: ["Website", "Development"],
    href: "/portfolio/web",
    bg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000",
  },
  {
    lines: ["App Analysis"],
    href: "/portfolio/app",
    bg: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2000",
  },
  {
    lines: ["SEO & Analysis"],
    href: "/portfolio/seo",
    bg: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2000",
  },
  {
    lines: ["SaaS"],
    href: "/portfolio/saas",
    bg: "/img/saas-bg.png", // put saas-bg.png in public/img
  },
];

const TOTAL = slides.length;
const ANIM_MS = 950;
const pad = (n: number) => String(n).padStart(2, "0");

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0); // always-current index for the event listeners
  const lockedRef = useRef(false);
  const sliderRef = useRef<HTMLElement>(null);

  const goTo = useCallback((n: number) => {
    const target = (n + TOTAL) % TOTAL; // loop
    if (target === indexRef.current || lockedRef.current) return;
    lockedRef.current = true;
    indexRef.current = target;
    setIndex(target);
    setTimeout(() => {
      lockedRef.current = false;
    }, ANIM_MS);
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const next = () => goTo(indexRef.current + 1);
    const prev = () => goTo(indexRef.current - 1);

    // Slider height = viewport - header height (used by .hero-slider in CSS)
    const header = document.querySelector<HTMLElement>(".header");
    const setHeight = () => {
      const h = header ? header.offsetHeight : 0;
      document.documentElement.style.setProperty("--pf-header", h + "px");
    };

    const popupOpen = () => document.body.classList.contains("cp-lock");

    // Keyboard (ignored while typing or while the contact popup is open)
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        popupOpen() ||
        (el &&
          (el.tagName === "INPUT" ||
            el.tagName === "TEXTAREA" ||
            el.tagName === "SELECT" ||
            el.isContentEditable))
      ) {
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    };

    // Mouse wheel (page scroll is released on first / last slide)
    const sliderInView = () => {
      const r = slider.getBoundingClientRect();
      return (
        r.bottom >= window.innerHeight - 5 && r.top < window.innerHeight * 0.5
      );
    };
    const onWheel = (e: WheelEvent) => {
      if (popupOpen() || !sliderInView()) return;

      const down = e.deltaY > 0;
      if (down && indexRef.current === TOTAL - 1) return; // scroll on to footer
      if (!down && indexRef.current === 0) return; // scroll up the page

      e.preventDefault();
      if (Math.abs(e.deltaY) < 10) return;
      if (down) next();
      else prev();
    };

    // Touch swipe
    let startX = 0;
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = startY - e.changedTouches[0].clientY;
      const dx = startX - e.changedTouches[0].clientX;
      const d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
      if (Math.abs(d) < 50) return;
      if (d > 0) next();
      else prev();
    };

    document.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    slider.addEventListener("touchstart", onTouchStart, { passive: true });
    slider.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("resize", setHeight);

    setHeight();
    // header height can change once fonts are loaded
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(setHeight);
    }

    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      slider.removeEventListener("touchstart", onTouchStart);
      slider.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", setHeight);
      document.documentElement.style.removeProperty("--pf-header");
    };
  }, [goTo]);

  return (
    <section className="hero-slider" ref={sliderRef}>
      {/* Background slides */}
      <div className="slides">
        {slides.map((slide, i) => {
          const cls =
            "slide" +
            (i === index ? " active" : "") +
            (i < index ? " before" : "");
          return (
            <div
              key={slide.href}
              className={cls}
              style={{ "--bg": `url('${slide.bg}')` } as CSSProperties}
              aria-hidden={i !== index}
            >
              <div className="overlay"></div>
              <div className="slide-content">
                <span className="slide-number">{pad(i + 1)}</span>
                <h1>
                  {slide.lines.map((line, k) => (
                    <span key={line}>
                      {k > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </h1>
                <Link
                  href={slide.href}
                  className="portfolio-btn"
                  tabIndex={i === index ? 0 : -1}
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Left navigation */}
      <div className="slide-navigation">
        {slides.map((slide, i) => (
          <button
            key={slide.href}
            type="button"
            className={`slide-link${i === index ? " active" : ""}`}
            onClick={() => goTo(i)}
          >
            {pad(i + 1)}
          </button>
        ))}
      </div>

      {/* Bottom controls */}
      <div className="slider-controls">
        <button
          className="pf-prev"
          type="button"
          onClick={() => goTo(index - 1)}
        >
          <span>←</span> Prev
        </button>

        <div className="slider-progress">
          <span className="current-slide">{pad(index + 1)}</span>
          <div className="progress-line">
            <span style={{ width: `${((index + 1) / TOTAL) * 100}%` }}></span>
          </div>
          <span>{pad(TOTAL)}</span>
        </div>

        <button
          className="pf-next"
          type="button"
          onClick={() => goTo(index + 1)}
        >
          Next <span>→</span>
        </button>
      </div>
    </section>
  );
}