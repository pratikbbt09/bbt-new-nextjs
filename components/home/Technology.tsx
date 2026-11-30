"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties, type ReactNode } from "react";

type Logo = { src: string; alt: string; style?: CSSProperties };
type Tab = { id: string; label: string; icon: ReactNode; logos: Logo[] };

const tabs: Tab[] = [
  {
    id: "web-design",
    label: "Web Design",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M3 9H21M9 9V20M15 9V20"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
    logos: [
      { src: "/img/figma.png", alt: "Figma" },
      { src: "/img/webflow.png", alt: "Webflow" },
      { src: "/img/wordpress.png", alt: "wordpress" },
      { src: "/img/shopify.png", alt: "Shopify", style: { width: 230 } },
    ],
  },
  {
    id: "database",
    label: "Database",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <ellipse
          cx="12"
          cy="5"
          rx="8"
          ry="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M4 5V18C4 22 20 22 20 18V5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M4 11C4 15 20 15 20 11"
          stroke="currentColor"
          strokeWidth="1.7"
        />
      </svg>
    ),
    logos: [
      { src: "/img/postgre.png", alt: "PostgreSQL", style: { maxWidth: 270 } },
      { src: "/img/mongo.png", alt: "MongoDB", style: { maxWidth: 270 } },
      { src: "/img/firebase.png", alt: "Firebase", style: { maxWidth: 270 } },
      { src: "/img/supabase.png", alt: "Supabase", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <rect
          x="3"
          y="3"
          width="18"
          height="13"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12 16V20M8 20H16"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/html.png", alt: "html", style: { maxWidth: 270 } },
      { src: "/img/css.png", alt: "CSS", style: { maxWidth: 270 } },
      { src: "/img/js.png", alt: "JavaScript", style: { maxWidth: 270 } },
      { src: "/img/react.png", alt: "React", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "product-management",
    label: "Product Management",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10L12 7H19A2 2 0 0 1 21 9V18A2 2 0 0 1 19 20H5A2 2 0 0 1 3 18V7.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12 10V17M8.5 13.5H15.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/jira.png", alt: "Jira", style: { maxWidth: 270 } },
      { src: "/img/notion.png", alt: "Notion", style: { maxWidth: 270 } },
      { src: "/img/trello.png", alt: "Trello", style: { maxWidth: 270 } },
      { src: "/img/clickup.png", alt: "ClickUp", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M4 5H20M4 12H15M4 19H18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/python.png", alt: "Python", style: { maxWidth: 270 } },
      { src: "/img/laravel.png", alt: "Laravel", style: { maxWidth: 270 } },
      { src: "/img/nodejs.png", alt: "Nodejs", style: { maxWidth: 270 } },
      { src: "/img/php.png", alt: "PHP", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "qa",
    label: "Quality Assurance",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M14 3L5 13H11L10 21L20 10H14V3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M4 3V6M2.5 4.5H5.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/cypress.png", alt: "Cypress", style: { maxWidth: 270 } },
      { src: "/img/selenium.png", alt: "Selenium", style: { maxWidth: 270 } },
      { src: "/img/jest.png", alt: "Jest", style: { maxWidth: 270 } },
      { src: "/img/browser.png", alt: "Browser", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "uiux",
    label: "UI/UX",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M13 2L4 13H11L10 22L20 9H13V2Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/ai.png", alt: "AI", style: { maxWidth: 270 } },
      { src: "/img/xd.png", alt: "xd", style: { maxWidth: 270 } },
      { src: "/img/adobe.png", alt: "adobe", style: { maxWidth: 270 } },
      { src: "/img/canva.png", alt: "Canva", style: { maxWidth: 270 } },
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    icon: (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M7 18H5.5A4.5 4.5 0 0 1 5 9A7 7 0 0 1 18.5 8A5 5 0 0 1 18.5 18H17"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M12 21V11M8.5 14.5L12 11L15.5 14.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    logos: [
      { src: "/img/aws.png", alt: "AWS", style: { maxWidth: 270 } },
      { src: "/img/google.png", alt: "google", style: { maxWidth: 270 } },
      { src: "/img/degital.png", alt: "degital", style: { maxWidth: 270 } },
      { src: "/img/microsoft.png", alt: "Microsoft", style: { maxWidth: 270 } },
    ],
  },
];

export default function Technology() {
  const [active, setActive] = useState(tabs[0].id);

  return (
    <section className="technology-section">
      <div className="technology-icon">
        <div className="icon-diamond diamond-back"></div>
        <div className="icon-diamond diamond-front">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M32 13C23 16 17 24 16 33"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M48 33C47 24 41 16 32 13"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M21 43C28 48 36 48 43 43"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="12" r="6" fill="white" />
            <circle cx="15" cy="35" r="6" fill="white" />
            <circle cx="49" cy="35" r="6" fill="white" />
          </svg>
        </div>
      </div>
      <h2>
        Powerful experiences are built on
        <br />
        smart technology
      </h2>

      <div className="technology-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`technology-tab${active === tab.id ? " active" : ""}`}
            data-tab={tab.id}
            onClick={() => setActive(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="technology-panels">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={`technology-panel${active === tab.id ? " active" : ""}`}
            data-panel={tab.id}
          >
            <div className="technology-slider">
              <div className="technology-track">
                {/* logos are doubled so the CSS slider loops seamlessly */}
                {[...tab.logos, ...tab.logos].map((logo, i) => (
                  <div
                    className="technology-slide"
                    key={`${logo.alt}-${i}`}
                    aria-hidden={i >= tab.logos.length ? true : undefined}
                  >
                    <img src={logo.src} alt={logo.alt} style={logo.style} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}