import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import "./terms.css";

export const metadata: Metadata = {
    title: "Terms and Conditions",
    description: "Terms and Conditions | Byte Brilliance Tech",
};

export default function page() {
  return (
    <>
      <section className="bbt-hero">
        <div className="bbt-hero__glow"></div>
        <div className="bbt-hero__content">
          <h1 className="bbt-hero__title">Terms of Use</h1>
          <nav className="bbt-hero__breadcrumb" aria-label="Breadcrumb">
            <Link href={"/"}>Byte Brilliance Tech</Link>
            <span className="bbt-hero__sep">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                width="25"
                height="25"
                x="0"
                y="0"
                viewBox="0 0 6.35 6.35"
                style={{enableBackground:"new 0 0 512 512"} as React.CSSProperties}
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
            <span className="bbt-hero__current">Terms of Use</span>
          </nav>
        </div>
      </section>

      <section className="bbt-terms">
        <div className="bbt-terms__container">
          <p className="bbt-terms__intro">
            Welcome to Byte Brilliance Tech. By using our website or services,
            you agree to follow these Terms and Conditions. Please read them
            carefully.
          </p>

          <div className="bbt-terms__block">
            <h3>1. Definitions</h3>
            <p>
              <strong>Company</strong> refers to Byte Brilliance Tech (“we”,
              “us”, or “our”), based in Gujarat, India.
            </p>
            <p>
              <strong>Service</strong> refers to our website:{" "}
              <a href="https://bytebrilliancetech.com/our-services/">
                https://bytebrilliancetech.com/our-services/
              </a>
            </p>
            <p>
              <strong>You</strong> means the user or the organization using our
              Service.
            </p>
            <p>
              <strong>Device</strong> refers to any device used to access our
              website.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>2. Acceptance of Terms</h3>
            <p>
              By accessing or using our Service, you agree to be bound by these
              Terms. If you do not agree, please do not use our Service. You
              must be 18 years or older to use our site.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>3. Privacy</h3>
            <p>
              Your use of our Service is also subject to our Privacy Policy,
              which explains how we collect and protect your information.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>4. External Links</h3>
            <p>
              Our site may contain links to third-party websites. We are not
              responsible for their content or privacy practices. Use them at
              your own risk.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>5. Termination</h3>
            <p>
              We may suspend or terminate your access to the Service at any
              time, especially if you violate these Terms.
            </p>
          </div>

          <div className="bbt-terms__block">
            <p>
              <strong>6.</strong> We are not liable for any indirect,
              incidental, special, or consequential damages, including but not
              limited to loss of data, business interruption, or loss of
              profits, arising out of or related to the use of our services.
            </p>
            <p>
              <strong>7.</strong> To the fullest extent permitted under Indian
              law, our total liability, if any, shall be limited to the actual
              amount paid by you for the service or ₹8,000 INR (equivalent to
              approximately $100 USD), whichever is lower.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>8. No Guarantees</h3>
            <p>
              We provide the Service “as is” and “as available,” without any
              warranties—express or implied.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>9. Governing Law</h3>
            <p>These Terms are governed by the laws of Gujarat, India.</p>
          </div>

          <div className="bbt-terms__block">
            <h3>10. Dispute Resolution</h3>
            <p>
              If you have any issues, please contact us first to try resolving
              the matter informally.
            </p>
          </div>

          <div className="bbt-terms__block">
            <h3>11. Updates to Terms</h3>
            <p>
              We may change these Terms at any time. If the changes are
              significant, we will notify you. Continued use of the Service
              means you accept the new Terms.
            </p>
          </div>

          <div className="bbt-terms__block bbt-terms__contact">
            <h3>Contact Us :</h3>
            <p>If you have questions about these Terms:</p>
            <ul>
              <li>
                <span>✉️</span> Email:{" "}
                <a href="mailto:info@bytebrilliancetech.com">
                    info@bytebrilliancetech.com
                </a>
              </li>
              <li>
                <span>🌐</span> By visiting this page on our website:{" "}
                <a href="https://bytebrilliancetech.com/contact">
                  https://bytebrilliancetech.com/contact
                </a>
              </li>
              <li>
                <span>🏢</span> Address: 205, 2nd Floor, Exxoniic Mall, Ashram
                Rd, Jahangir Pura, Surat, Gujarat 395005
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
