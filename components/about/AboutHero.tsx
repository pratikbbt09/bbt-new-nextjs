import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="about-hero">
      <div className="container">
        <h1 className="hero-title">
          Learn more About us We Build
          <span className="highlight-text">What Comes Next.</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-description">
            We are a team of thinkers, designers, and developers passionate
            about turning ambitious ideas into meaningful digital experiences
            that shape categories and endure.
          </p>
          <div className="hero-actions">
            <button className="work-button" data-contact-open>
              Let&apos;s Work Together{" "}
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
            <a href="#principles" className="explore-link">
              EXPLORE OUR PRINCIPLES
              <span className="down-arrow">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}