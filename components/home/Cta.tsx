/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Cta() {
  return (
    <section className="cta">
      <div className="cta__capsule">
        <div className="cta__left">
          <h2 className="cta__title">
            Ready to go from <br />
            Idea to <br />
            Impact?
          </h2>
          <p className="cta__text">
            Why not try us out before handing over your big idea? Let’s bring
            some bold ideas to life together!
          </p>
          <button className="cta__btn" data-contact-open>
            <span>Schedule a free consultation</span>
            <span className="cta__btn-icon">
              <svg
                viewBox="0 0 24 24"
                width="14"
                height="14"
                fill="none"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </span>
          </button>
        </div>
        <div className="cta__phone">
          <img src="/img/smartphone.png" alt="App preview" />
        </div>
      </div>
    </section>
  );
}