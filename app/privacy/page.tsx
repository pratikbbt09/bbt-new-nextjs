import type { Metadata } from "next";
import React from "react";
import "./privacy.css";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description: "Privacy Policy | Byte Brilliance Tech",
};

export default function page() {
  return (
    <>
      <section className="bbt-hero">
        <div className="bbt-hero__glow"></div>
        <div className="bbt-hero__content">
          <h1 className="bbt-hero__title">Privacy Policy</h1>
          <nav className="bbt-hero__breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Byte Brilliance Tech</Link>
            <span className="bbt-hero__sep">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="25"
                height="25"
                x="0"
                y="0"
                viewBox="0 0 6.35 6.35"
                style={{enableBackground: "new 0 0 512 512"} as React.CSSProperties}
              >
                <g>
                  <path
                    d="M2.258 1.315a.265.265 0 0 0-.174.469L3.703 3.17l-1.62 1.386a.265.265 0 1 0 .345.4L4.28 3.373a.265.265 0 0 0 0-.403L2.428 1.382a.27.27 0 0 0-.17-.067"
                    fill="#000"
                    opacity="1"
                    data-original="#000000"
                  ></path>
                </g>
              </svg>
            </span>
            <span className="bbt-hero__current">Privacy Policy</span>
          </nav>
        </div>
      </section>

      <section className="bbt-privacy">
        <div className="bbt-privacy__inner">
          <p>
            At Byte Brilliance Tech, your privacy matters to us. This Privacy
            Policy explains how we collect, use, and protect your personal
            information when you visit{" "}
            <a href="https://bytebrilliancetech.com/contact/">
              https://bytebrilliancetech.com/contact/
            </a>
          </p>

          <h2>What We Collect We may collect the following information :</h2>
          <p>Name, email, phone number, address</p>
          <p>Device and browser information</p>
          <p>Pages visited and time spent on our site</p>
          <p>Cookies and similar tracking data</p>

          <h2>How We Use Your Data We use your data to :</h2>
          <p>Provide and improve our services</p>
          <p>Contact you for updates or offers</p>
          <p>Manage your account and preferences</p>
          <p>Analyze site usage and improve functionality</p>
          <p>Comply with legal obligations</p>

          <h2>Cookies :</h2>
          <p>
            We use cookies to personalize your experience. You can control
            cookies in your browser settings. Some cookies are essential for our
            website to function properly.
          </p>

          <h2>Sharing Information We may share your data with :</h2>
          <p>Service providers helping us operate the site</p>
          <p>Business partners (with your consent)</p>
          <p>Legal authorities if required</p>
          <p>In case of a business transfer or merger</p>
          <p>We never sell your data.</p>

          <h2>Data Retention &amp; Security :</h2>
          <p>
            We retain your data only as long as necessary and protect it using
            industry-standard security practices. However, no method of
            transmission is 100% secure.
          </p>

          <h2>Your Rights :</h2>
          <p>
            You can request to access, update, or delete your personal data at
            any time. Contact us to manage your preferences or remove your data.
          </p>

          <h2>Children’s Privacy :</h2>
          <p>
            Our services are not intended for users under 13. We do not
            knowingly collect data from children.
          </p>

          <h2>Third-Party Links :</h2>
          <p>
            Our website may contain links to third-party sites. We are not
            responsible for their privacy practices.
          </p>

          <h2>Contact Us :</h2>
          <div className="bbt-contact">
            <p>
                <span>✉️</span> Email:{" "}
                <a href="mailto:info@bytebrilliancetech.com">
                    info@bytebrilliancetech.com
                </a>
            </p>
            <p>
              🌐 By visiting this page on our website:{" "}
              <a href="https://bytebrilliancetech.com/contact/">
                https://bytebrilliancetech.com/contact/
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
