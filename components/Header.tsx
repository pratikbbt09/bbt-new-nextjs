/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "HOME" },
  { href: "/portfolio", label: "PORTFOLIO" },
  { href: "/about", label: "ABOUT US" },
  { href: "/contact", label: "CONTACT US" },
];

// "/portfolio" stays highlighted on /portfolio/uiux, /portfolio/web ...
const isActive = (pathname: string, href: string) =>
  href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(href + "/");

const WORDS = ["Innovate", "Inspire", "Illuminate"];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  // Word ticker: one word active at a time
  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      900,
    );
    return () => clearInterval(id);
  }, []);

  // Mobile menu: close on outside click, Escape, and when resizing to desktop
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 991) setOpen(false);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className="header">
      <header
        className={`site-header${open ? " nav-open" : ""}`}
        ref={headerRef}
      >
        <div className="navbar">
          {/* Logo */}
          <Link href="/" className="logo">
            <img className="header-logo" src="/img/logo.png" alt="logo" />
          </Link>

          {/* Navigation */}
          <nav className="main-nav" id="mainNav">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={isActive(pathname, link.href) ? "active" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="word-ticker">
            {WORDS.map((word, i) => (
              <span
                key={word}
                className={i === wordIndex ? "active" : undefined}
              >
                {word}
              </span>
            ))}
          </div>

          {/* Opens the contact popup (see ContactPopup.tsx) */}
          <button className="quote-btn" data-content-open>
            Get a Quote
          </button>

          <button
            type="button"
            className="nav-toggle"
            id="navToggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mainNav"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((o) => !o);
            }}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
    </header>
  );
}