"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { stats } from "@/data/about";

const DURATION = 2000;

// Counts from 0 to `target` when it scrolls into view (ease-out, 2s)
function Counter({ target }: { target: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.5);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }

    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(progress < 1 ? Math.floor(eased * target) : target);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);

  return (
    <span className="counter" ref={ref} data-target={target}>
      {value}
    </span>
  );
}

export default function Essence() {
  const [leftRef, leftSeen] = useInView<HTMLDivElement>(0.2);
  const [rightRef, rightSeen] = useInView<HTMLDivElement>(0.2);

  return (
    <section className="essence-section">
      <div className="essence-container">
        <div className="essence-flex">
          {/* LEFT CONTENT */}
          <div
            ref={leftRef}
            className={`essence-content reveal-left${leftSeen ? " show" : ""}`}
          >
            <span className="essence-label">OUR ESSENCE</span>

            <h2 className="essence-heading">
              Building Digital Experiences
              <br />
              That Move Businesses Forward
            </h2>

            <p className="essence-description">
              We combine creative thinking, strategic planning, and modern
              technology to build digital products that solve real problems.
              From initial ideas to fully developed solutions, we help
              businesses transform their vision into meaningful digital
              experiences.
            </p>

            {/* Quote */}
            <div className="essence-quote">
              &quot;We believe the best digital products live at the
              intersection of human-centered craft and cutting-edge
              computational power.&quot;
            </div>

            {/* Statistics */}
            <div className="essence-stats">
              {stats.map((s) => (
                <div className="stat-item" key={s.label}>
                  <h3>
                    <Counter target={s.target} />
                    {s.suffix}
                  </h3>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            ref={rightRef}
            className={`essence-image reveal-right${rightSeen ? " show" : ""}`}
          >
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85"
              alt="Creative team working together"
            />
          </div>
        </div>
      </div>
    </section>
  );
}