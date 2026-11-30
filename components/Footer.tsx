/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-left">
          <a href="#" className="brand-logo">
            <img className="header-logo" src="/img/logo.png" alt="logo" />
          </a>
          <div className="address-card">
            <div className="location-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C7.58 2 4 5.58 4 10c0 5.5 8 12 8 12s8-6.5 8-12c0-4.42-3.58-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
              </svg>
            </div>
            <p>
              205, 2nd Floor, Exxoniic Mall,
              <br />
              Ashram Rd, Jahangir Pura, Surat,
              <br />
              Gujarat 395005
            </p>
          </div>
        </div>
        <div className="footer-right">
          <div className="footer-heading">
            <h2>We are here to</h2>
            <img
              src="/img/footer-logo.png"
              alt="footer-logos"
              className="footer"
            />
          </div>
          <div className="footer-links">
            <div className="social-links">
              <a
                href="https://www.instagram.com/bytebrilliancetech1992/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/img/instagram.png" alt="logo" />
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/byte-brilliance-technology/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/img/linkedin.png" alt="logo" />
                Linkedin
              </a>
            </div>
            <div className="policy-links">
              <Link href="/privacy">
                Privacy Policy <span>↗</span>
              </Link>
              <Link href="/terms">
                Terms of use <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>Copyright © 2026 bytebrilliancetech</p>
        <p>All rights reserved</p>
      </div>
    </footer>
  );
}