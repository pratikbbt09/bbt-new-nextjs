"use client";

import Link from "next/link";
import { useRef } from "react";

export default function Collaboration() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Glow follows the mouse (CSS variables read by .collaboration-content::before)
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  function onLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--mouse-x", "-500px");
    el.style.setProperty("--mouse-y", "-500px");
  }

  return (
    <section className="collaboration-section">
      <div className="container">
        <div
          className="collaboration-content"
          ref={cardRef}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <h1>
            Ready to explore the next
            <br />
            frontier of your digital
            <br />
            product?
          </h1>
          <p>
            We partner with visionary founders, design leaders, and
            <br />
            engineering teams. Let’s co-create something unforgettable.
          </p>

          <div className="collaboration-buttons">
            {/* data-contact-open = opens the contact popup */}
            <button className="work-button" data-contact-open>
              Start A Conversation
              <span className="button-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17L17 7M7 7H17V17"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            {/* <a href="#" className="secondary-btn">
              View Open Positions
            </a> */}
          </div>
        </div>
      </div>
    </section>
  );
}