import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="cf">
      <div className="cf__wrap">
        {/* Left */}
        <div className="cf__info">
          <span className="cf__eyebrow">
            <i></i>CONTACT US
          </span>
          <h2 className="cf__heading">
            Let’s Start a <em>Conversation</em>
          </h2>
          <p className="cf__text">
            Have a project, question, or idea in mind? We’d love to hear from
            you.
          </p>
          <ul className="cf__list">
            <li>
              <span className="cf__ico cf__ico--fill">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="M4 7.5l8 6 8-6" />
                </svg>
              </span>
              <a href="mailto:info@bytebrilliancetech.com">
                info@bytebrilliancetech.com
              </a>
            </li>
            <li>
              <span className="cf__ico">
                <svg viewBox="0 0 24 24">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <a href="tel:+918433630863">+91 84336 30863</a>
            </li>
            <li>
              <span className="cf__ico">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <span>Surat, Gujarat, India</span>
            </li>
          </ul>
        </div>

        {/* Right: card */}
        <ContactForm />
      </div>
    </section>
  );
}