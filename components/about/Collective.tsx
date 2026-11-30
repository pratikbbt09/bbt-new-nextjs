"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { team } from "@/data/about";

export default function Collective() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0); // current scroll position (px)
  const [max, setMax] = useState(0); // furthest possible position (px)

  // Measure how far the track can move; re-measure on resize / font load
  useEffect(() => {
    const measure = () => {
      const slider = sliderRef.current;
      const track = trackRef.current;
      if (!slider || !track) return;
      const m = Math.max(0, track.scrollWidth - slider.clientWidth);
      setMax(m);
      setPos((p) => Math.max(0, Math.min(p, m)));
    };
    measure();
    window.addEventListener("resize", measure);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    return () => window.removeEventListener("resize", measure);
  }, []);

  // One step = width of one card + the gap between cards
  function getStep() {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return first.getBoundingClientRect().width + gap;
  }

  function move(dir: 1 | -1) {
    const step = getStep();
    setPos((p) => Math.max(0, Math.min(p + dir * step, max)));
  }

  return (
    <section className="collective-section">
      <div className="container">
        <div className="collective-header">
          <div className="header-content">
            <h1>Good Ideas Come From Great People.</h1>
            <p>
              Meet the creative minds, systems thinkers, and technology
              enthusiasts working together
              <br className="desktop-break" />
              to turn radical possibilities into reality.
            </p>
          </div>

          <div className="slider-arrows">
            <button
              type="button"
              className="slider-btn prev-btn"
              aria-label="Previous"
              disabled={pos <= 1}
              onClick={() => move(-1)}
            >
              &larr;
            </button>
            <button
              type="button"
              className="slider-btn next-btn"
              aria-label="Next"
              disabled={pos >= max - 1}
              onClick={() => move(1)}
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className="team-slider" ref={sliderRef}>
          <div
            className="team-track"
            ref={trackRef}
            style={{ transform: `translateX(-${pos}px)` }}
          >
            {team.map((person) => (
              <div className="team-card" key={person.name}>
                <div className="team-image">
                  <img src={person.img} alt={person.name} />
                </div>
                <div className="team-info">
                  <div className="name-row">
                    <span className="team-dot active-dot"></span>
                    <a href={person.linkedin}>{person.name}</a>
                  </div>
                  <h3>{person.role}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}