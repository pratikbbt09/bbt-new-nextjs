"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { philosophyCards } from "@/data/about";

const TOTAL = philosophyCards.length;
const AUTO_MS = 3500;
const pad = (n: number) => String(n).padStart(2, "0");

// 3 copies of the cards (before | real | after) = seamless infinite loop.
const allCards = [...philosophyCards, ...philosophyCards, ...philosophyCards];

export default function Philosophy() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(TOTAL); // start on the first card of the middle copy
  const animatingRef = useRef(false);
  const autoRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const fallbackRef = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const [index, setIndex] = useState(TOTAL);

  const realIndex = (((index - TOTAL) % TOTAL) + TOTAL) % TOTAL;

  // Move the track to the current card
  const update = useCallback((animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[indexRef.current] as HTMLElement | undefined;
    if (!card) return;

    track.style.transition = animate
      ? "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";
    track.style.transform = `translate3d(-${card.offsetLeft}px, 0, 0)`;
    setIndex(indexRef.current);
  }, []);

  // After a move: jump back into the middle copy without animation
  const settle = useCallback(() => {
    clearTimeout(fallbackRef.current);
    if (indexRef.current >= TOTAL * 2) {
      indexRef.current = TOTAL;
      update(false);
    } else if (indexRef.current < TOTAL) {
      indexRef.current = TOTAL * 2 - 1;
      update(false);
    }
    animatingRef.current = false;
  }, [update]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (animatingRef.current) return;
      animatingRef.current = true;
      indexRef.current += dir;
      update(true);
      // safety net in case "transitionend" never fires
      fallbackRef.current = setTimeout(settle, 900);
    },
    [update, settle],
  );

  const startAuto = useCallback(() => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(() => go(1), AUTO_MS);
  }, [go]);

  useEffect(() => {
    const onResize = () => update(false);
    window.addEventListener("resize", onResize);

    update(false);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => update(false));
    }
    startAuto();

    return () => {
      window.removeEventListener("resize", onResize);
      clearInterval(autoRef.current);
      clearTimeout(fallbackRef.current);
    };
  }, [update, startAuto]);

  return (
    <section className="philosophy-section" id="principles">
      <div className="container">
        {/* Heading */}
        <div className="philosophy-header">
          <div className="heading-content">
            <span className="eyebrow">FOUNDATIONAL VALUES</span>
            <h2>Our Philosophy</h2>
          </div>

          <div className="slider-controls">
            <div className="slide-counter">
              <span className="current-slide">{pad(realIndex + 1)}</span>
              <span>/</span>
              <span>{pad(TOTAL)}</span>
            </div>

            <button
              type="button"
              className="slider-arrow prev-btn"
              aria-label="Previous slide"
              onClick={() => {
                go(-1);
                startAuto();
              }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className="slider-arrow next-btn"
              aria-label="Next slide"
              onClick={() => {
                go(1);
                startAuto();
              }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="heading-progress">
            <span
              className="progress-fill"
              style={{ width: `${((realIndex + 1) / TOTAL) * 100}%` }}
            ></span>
          </div>
        </div>

        {/* Slider */}
        <div className="philosophy-viewport">
          <div
            className="philosophy-track"
            ref={trackRef}
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget) settle();
            }}
          >
            {allCards.map((card, i) => (
              <div
                key={`${card.num}-${i}`}
                className={`philosophy-card${i === index ? " active" : ""}`}
                aria-hidden={i < TOTAL || i >= TOTAL * 2 ? true : undefined}
              >
                <div className="card-top">
                  <span>{card.num}</span>
                  <div className="card-icon">{card.icon}</div>
                </div>
                <div className="card-line"></div>
                <div className="card-content">
                  <span className="card-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <div className="card-bottom">
                  <span>Principle {card.num}</span>
                  <span className="dot"></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}