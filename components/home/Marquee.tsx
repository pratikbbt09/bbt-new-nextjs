export default function Marquee() {
  return (
    <section className="services">
      <p className="services__tagline">
        All the tech your product needs, in one place
      </p>
      <div className="marquee">
        <div className="marquee__group">
          <span className="marquee__item c-white">Branding</span>
          <span className="sep sep--square"></span>
          <span className="marquee__item c-lime">Web Development</span>
          <svg
            className="sep sep--star"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
          </svg>
          <span className="marquee__item c-red">UI / UX</span>
          <span className="sep sep--cricle"></span>
        </div>
        <div className="marquee__group" aria-hidden="true">
          <span className="marquee__item c-white">Branding</span>
          <span className="sep sep--square"></span>
          <span className="marquee__item c-lime">Web Development</span>
          <svg
            className="sep sep--star"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z" />
          </svg>
          <span className="marquee__item c-red">UI / UX</span>
          <span className="sep sep--square"></span>
        </div>
      </div>
    </section>
  );
}