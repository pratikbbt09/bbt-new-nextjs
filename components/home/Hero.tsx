/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-inner">
        <div className="hero-content">
          <span className="hero-eyebrow">Software Development Partner</span>
          <h1 className="hero-title">
            Turning Ideas Into
            <br className="desktop-break" />
            Powerful Digital
            <br className="desktop-break" />
            <span className="hero-underline">Products.</span>
          </h1>
          <p className="hero-description">
            We design, develop, and scale websites, applications, and software
            solutions that move businesses forward.
          </p>
          <div className="hero-tags">
            <Link
              href="/portfolio/web"
              className="hero-tag"
              aria-label="Web Development"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M8.5 6.5L3.2 12l5.3 5.5M15.5 6.5l5.3 5.5-5.3 5.5M13.6 4.6l-3.2 14.8"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Web Development</span>
            </Link>
            <Link href="/portfolio/saas" className="hero-tag" aria-label="SaaS">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>SaaS</span>
            </Link>
            <Link
              href="/portfolio/app"
              className="hero-tag"
              aria-label="Mobile Apps"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="6.5"
                  y="2.5"
                  width="11"
                  height="19"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M10.5 18.5h3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>Mobile Apps</span>
            </Link>
            <Link
              href="/portfolio/uiux"
              className="hero-tag"
              aria-label="UI/UX Design"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 20l1.3-4.7L16.2 4.4l3.4 3.4L8.7 18.7L4 20z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.3 6.3l3.4 3.4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>UI/UX Design</span>
            </Link>
            <Link
              href="/portfolio/seo"
              className="hero-tag"
              title="SEO Services"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <circle
                  cx="10.5"
                  cy="10.5"
                  r="6.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M15.5 15.5L20.5 20.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M7.6 12.4l2.2-2.3 1.7 1.4 2.4-2.9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>SEO</span>
            </Link>
          </div>
          <Link href="/contact" className="hero-button">
            <span>Explore Our Capabilities</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17L17 7M8 7h9v9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
        <div className="hero-visual">
          <img
            className="hero-road"
            src="/img/Glossy_Orange_S-Curve_Road.png"
            alt=""
            aria-hidden="true"
          />
          <div
            className="hero-card"
            style={
              {
                "--x": "18%",
                "--y": "61%",
                "--r": "8deg",
                "--f": "0s",
              } as CSSProperties
            }
          >
            <div className="hero-card-inner">
              <svg viewBox="2 2 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4 20l1.3-4.7L16.2 4.4l3.4 3.4L8.7 18.7L4 20z"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.3 6.3l3.4 3.4"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
              <span>UI/UX</span>
            </div>
          </div>
          <div
            className="hero-card"
            style={
              {
                "--x": "50%",
                "--y": "43%",
                "--r": "8deg",
                "--f": "-1.5s",
              } as CSSProperties
            }
          >
            <div className="hero-card-inner">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M8.5 6.5L3.2 12l5.3 5.5M15.5 6.5l5.3 5.5-5.3 5.5M13.6 4.6l-3.2 14.8"
                  stroke="#F7931E"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Web Development</span>
            </div>
          </div>
          <div
            className="hero-card"
            style={
              {
                "--x": "32%",
                "--y": "24%",
                "--r": "8deg",
                "--f": "-3s",
              } as CSSProperties
            }
          >
            <div className="hero-card-inner">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle
                  cx="10.5"
                  cy="10.5"
                  r="6.5"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                />
                <path
                  d="M15.5 15.5L20.5 20.5"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M7.6 12.4l2.2-2.3 1.7 1.4 2.4-2.9"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>SEO</span>
            </div>
          </div>
          <div
            className="hero-card"
            style={
              {
                "--x": "46%",
                "--y": "3%",
                "--r": "8deg",
                "--f": "-4.5s",
              } as CSSProperties
            }
          >
            <div className="hero-card-inner">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3l9 4.5-9 4.5-9-4.5L12 3z"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"
                  stroke="#F7931E"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>SaaS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}