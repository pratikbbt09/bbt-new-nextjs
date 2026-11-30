/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { CSSProperties } from "react";
import { getPrevNext, type PortfolioPage } from "@/data/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

export default function PortfolioDetail({ page }: { page: PortfolioPage }) {
  const { prev, next } = getPrevNext(page.slug);

  return (
    <div className="portfolio-detail">
      {/* ===== Hero ===== */}
      <section
        className="services-hero"
        style={{ "--hero-bg": `url('${page.heroBg}')` } as CSSProperties}
      >
        <div className="services-overlay"></div>

        <div className="services-content">
          <h1>
            {page.title.first && <span>{page.title.first}</span>}
            <span className="orange-text">{page.title.accent}</span>
          </h1>

          <div className="breadcrumb">
            <span className="breadcrumb-line"></span>
            <Link href="/portfolio">PORTFOLIO</Link>
            <span className="breadcrumb-arrow">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 6.35 6.35"
                aria-hidden="true"
              >
                <g>
                  <path
                    d="M2.258 1.315a.265.265 0 0 0-.174.469L3.703 3.17l-1.62 1.386a.265.265 0 1 0 .345.4L4.28 3.373a.265.265 0 0 0 0-.403L2.428 1.382a.27.27 0 0 0-.17-.067"
                    fill="#fff"
                    opacity="1"
                  />
                </g>
              </svg>
            </span>
            <span className="current-page">{page.breadcrumb}</span>
            <span className="breadcrumb-line"></span>
          </div>
        </div>
      </section>

      {/* ===== Projects ===== */}
      <section className="tt-work">
        <div className="container">
          <h2 className="tt-work__heading">{"What We've Built"}</h2>

          {page.projects.map((project, i) => {
            // alternate image left / right
            const reversed = (i % 2 === 0) === page.reverseFirst;
            return (
              <div
                key={project.url}
                className={reversed ? "tt-work__item-1" : "tt-work__item"}
              >
                <div className="tt-work__vertical">{project.name}</div>

                <a
                  className="tt-work__frame"
                  href={project.url}
                  aria-label={`Project ${pad(i + 1)}: ${project.name}`}
                >
                  {/* 1st image (cover) */}
                  <img
                    className="tt-work__cover"
                    src={project.cover}
                    alt={`${project.name} cover`}
                  />
                  {/* 2nd image (full page screenshot, scrolls on hover) */}
                  <span className="tt-work__shot">
                    <img
                      src={project.shot}
                      alt={`${project.name} full page screenshot`}
                    />
                  </span>
                </a>

                <div className="tt-work__content">
                  <span className="tt-work__label">Project {pad(i + 1)}</span>
                  <h3 className="tt-work__title">{project.title}</h3>
                </div>
              </div>
            );
          })}

          {/* Previous / Next project */}
          <nav className="pn-nav" aria-label="Project navigation">
            <Link
              href={`/portfolio/${prev.slug}`}
              className="pn-link pn-link--prev"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 12H4" />
                <path d="M10 6l-6 6 6 6" />
              </svg>
              <span>Previous Project</span>
            </Link>

            <Link
              href={`/portfolio/${next.slug}`}
              className="pn-link pn-link--next"
            >
              <span>Next Project</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16" />
                <path d="M14 6l6 6-6 6" />
              </svg>
            </Link>
          </nav>
        </div>
      </section>

      {/* ===== Outline marquee ===== */}
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1, 2, 3].map((n) => (
            <span className="marquee-item" key={n}>
              Empowering Global Brands with Brilliance
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}