import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="bb4">
      <div className="bb4__grid">
        <div className="bb4__side bb4__side--left" aria-hidden="true">
          <div className="bb4__mail">
            <svg
              viewBox="0 0 64 64"
              width="96"
              height="96"
              fill="none"
              stroke="#ff8000"
              strokeWidth="3.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <rect x="6" y="14" width="52" height="36" rx="6" />
              <path d="M8 18l24 18 24-18" />
            </svg>
            <i className="bb4__dot"></i>
          </div>
        </div>
        <div className="bb4__content">
          <h1 className="bb4__title">
            Get in <em>Touch</em>
          </h1>
          <nav className="bb4__crumb" aria-label="Breadcrumb">
            <i className="bb4__line"></i>
            <Link href="/">Home</Link>
            <b aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                x="0"
                y="0"
                viewBox="0 0 6.35 6.35"
              >
                <g>
                  <path
                    d="M2.258 1.315a.265.265 0 0 0-.174.469L3.703 3.17l-1.62 1.386a.265.265 0 1 0 .345.4L4.28 3.373a.265.265 0 0 0 0-.403L2.428 1.382a.27.27 0 0 0-.17-.067"
                    fill="#fff"
                    opacity="1"
                    data-original="#000000"
                  ></path>
                </g>
              </svg>
            </b>
            <span aria-current="page">Contact Us</span>
            <i className="bb4__line"></i>
          </nav>
        </div>
        <div className="bb4__side bb4__side--right" aria-hidden="true">
          <div className="bb4__orbit">
            <div className="bb4__ring bb4__ring--1">
              <i></i>
            </div>
            <div className="bb4__ring bb4__ring--2">
              <i></i>
            </div>
            <div className="bb4__core">
              <svg
                viewBox="0 0 64 64"
                width="64"
                height="64"
                fill="none"
                stroke="#7c6cff"
                strokeWidth="3.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M58 8L28 38" />
                <path d="M58 8L40 58l-12-20L8 26z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}