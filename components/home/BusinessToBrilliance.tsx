"use client";

import { useEffect, useRef } from "react";

export default function BusinessToBrilliance() {
  const ref = useRef<HTMLElement>(null);

  // Orange words: grey -> orange according to scroll position
  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const words = section.querySelectorAll<HTMLElement>(".bb-orange");
    const from = [196, 196, 196]; // grey   #c4c4c4
    const to = [232, 128, 31]; //    orange #e8801f

    function update() {
      const vh = window.innerHeight;
      words.forEach((el) => {
        const r = el.getBoundingClientRect();
        // 0 when the word enters the bottom of the screen,
        // 1 when it reaches ~35% from the top
        const start = vh * 0.95;
        const end = vh * 0.35;
        let p = (start - r.top) / (start - end);
        p = Math.max(0, Math.min(1, p));
        const c = from.map((f, i) => Math.round(f + (to[i] - f) * p));
        el.style.color = `rgb(${c.join(",")})`;
      });
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      words.forEach((el) => el.style.removeProperty("color"));
    };
  }, []);

  return (
    <section className="bb-section" ref={ref}>
      <div className="bb-wrap">
        <div className="bb-row">
          <div className="bb-line">
            <span className="bb-grey">Business</span>
            <span className="bb-to">to</span>
          </div>
          <div className="bb-line">
            <p className="bb-text left">
              From core systems to customer experience, we build what matters.
            </p>
            <span className="bb-orange">Brilliance</span>
          </div>
        </div>
        <div className="bb-row">
          <div className="bb-line">
            <span className="bb-grey">Blueprint</span>
            <span className="bb-to">to</span>
          </div>
          <div className="bb-line">
            <span className="bb-orange">Build</span>
            <p className="bb-text right">
              We transform strategic ideas into functional, scalable digital
              solutions.
            </p>
          </div>
        </div>
        <div className="bb-row">
          <div className="bb-line">
            <span className="bb-grey">Thinking</span>
            <span className="bb-to">to</span>
          </div>
          <div className="bb-line">
            <p className="bb-text left">
              We bring your ideas to life through smart, scalable tech.
            </p>
            <span className="bb-orange">Technology</span>
          </div>
        </div>
      </div>
    </section>
  );
}