"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { faqs } from "@/data/faq";

/* ---- EDIT TIMINGS / MOTION / SCROLL COLOURS HERE ---- */
const CFG = {
  hoverDuration: 0.4,
  hoverEase: "power3.out",
  textShift: 10,
  numScale: 1.05,
  numShift: 10,
  ghostFill: "rgba(217, 222, 220, 0)", // hollow numerals
  ghostStroke: "rgb(190, 190, 190)",

  // Cards 01, 03, 05: white normal -> peach on hover
  greyBg: "#fff",
  orangeBg: "rgb(255, 228, 196)",

  // Cards 02, 04, 06: peach normal -> white on hover
  whiteBg: "rgb(255, 255, 255)",

  hoverText: "rgb(0, 0, 0)",
  hoverNum: "rgb(0, 0, 0)",

  typeWord: "help?",
  typeSpeed: 0.08,
  deleteSpeed: 0.05,
  typeHold: 1.2,
  typeRestart: 0.4,

  // Scroll: section goes from light to dark
  dark: {
    bg: "rgb(17, 17, 17)",
    stat: "rgb(255, 255, 255)",
    typed: "rgb(138, 138, 138)",
  },
  scrollStart: "top 75%",
  scrollEnd: "top 15%",
  cardsIn: { distance: 45, start: "top 100%", end: "top 68%", scrub: 1 },
};

const normalBg = (i: number) => (i % 2 === 0 ? CFG.greyBg : CFG.orangeBg);
const hoverBg = (i: number) => (i % 2 === 0 ? CFG.orangeBg : CFG.whiteBg);

export default function Faq() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let cancelled = false;
    const cleanups: Array<() => void> = [];

    // gsap.context tracks every tween/ScrollTrigger created inside,
    // so ctx.revert() fully cleans up (also in React Strict Mode).
    const ctx = gsap.context(() => {
      /* ===== Scroll animation: light -> dark ===== */
      if (reduceMotion) {
        gsap.set(root, {
          "--faq-bg": CFG.dark.bg,
          "--faq-static": CFG.dark.stat,
          "--faq-typed": CFG.dark.typed,
        });
      } else {
        gsap.to(root, {
          "--faq-bg": CFG.dark.bg,
          "--faq-static": CFG.dark.stat,
          "--faq-typed": CFG.dark.typed,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: CFG.scrollStart,
            end: CFG.scrollEnd,
            scrub: 0.6,
          },
        });

        root.querySelectorAll<HTMLElement>(".faq-card").forEach((card, i) => {
          const fromX = (i % 2 === 0 ? -1 : 1) * CFG.cardsIn.distance;
          gsap.fromTo(
            card,
            { xPercent: fromX, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: "none",
              force3D: true,
              scrollTrigger: {
                trigger: card,
                start: CFG.cardsIn.start,
                end: CFG.cardsIn.end,
                scrub: CFG.cardsIn.scrub,
              },
            }
          );
        });

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            if (!cancelled) ScrollTrigger.refresh();
          });
        }
      }

      /* ===== Heading typing loop ===== */
      const typedEl = root.querySelector<HTMLElement>(".faq-title-typed");
      if (typedEl) {
        if (reduceMotion) {
          typedEl.textContent = CFG.typeWord;
        } else {
          const word = CFG.typeWord;
          const len = word.length;
          const state = { n: 0 };
          const renderText = () => {
            typedEl.textContent = word.slice(0, Math.round(state.n));
          };
          gsap
            .timeline({ repeat: -1, delay: 0.4 })
            .to(state, {
              n: len,
              duration: len * CFG.typeSpeed,
              ease: `steps(${len})`,
              onUpdate: renderText,
            })
            .to(state, { n: len, duration: CFG.typeHold })
            .to(state, {
              n: 0,
              duration: len * CFG.deleteSpeed,
              ease: `steps(${len})`,
              onUpdate: renderText,
            })
            .to(state, { n: 0, duration: CFG.typeRestart });
        }
        cleanups.push(() => {
          typedEl.textContent = "";
        });
      }

      /* ===== Cards: hover / focus / tap ===== */
      const cards = Array.from(
        root.querySelectorAll<HTMLElement>(".faq-card")
      );

      cards.forEach((card, i) => {
        gsap.set(card, { backgroundColor: normalBg(i) });
        gsap.set(card.querySelector(".faq-a"), {
          y: CFG.textShift,
          opacity: 0,
          color: CFG.hoverText,
        });
      });

      const render = () => {
        const dur = reduceMotion ? 0 : CFG.hoverDuration;
        cards.forEach((card, i) => {
          const active = card.classList.contains("is-active");
          const q = card.querySelector<HTMLElement>(".faq-q")!;
          const a = card.querySelector<HTMLElement>(".faq-a")!;
          const num = card.querySelector<HTMLElement>(".faq-num")!;
          const dir = card.classList.contains("faq-card--flip") ? 1 : -1;
          const o = { duration: dur, ease: CFG.hoverEase, overwrite: "auto" as const };

          gsap.to(q, {
            opacity: active ? 0 : 1,
            y: active ? -CFG.textShift : 0,
            ...o,
          });
          gsap.to(a, {
            opacity: active ? 1 : 0,
            y: active ? 0 : CFG.textShift,
            color: CFG.hoverText,
            ...o,
          });
          gsap.to(card, {
            backgroundColor: active ? hoverBg(i) : normalBg(i),
            ...o,
          });
          gsap.to(num, {
            color: active ? CFG.hoverNum : CFG.ghostFill,
            "--faq-stroke": active ? CFG.hoverNum : CFG.ghostStroke,
            scale: active ? CFG.numScale : 1,
            y: active ? dir * CFG.numShift : 0,
            ...o,
          });

          a.style.pointerEvents = active ? "auto" : "none";
          card.setAttribute("aria-expanded", active ? "true" : "false");
        });
      };

      const setActive = (target: HTMLElement | null) => {
        cards.forEach((c) => c.classList.toggle("is-active", c === target));
        render();
      };

      cards.forEach((card) => {
        const toggle = () =>
          setActive(card.classList.contains("is-active") ? null : card);
        const onEnter = () => setActive(card);
        const onLeave = () => setActive(null);
        const onKey = (e: KeyboardEvent) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        };

        if (canHover) {
          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          card.addEventListener("focus", onEnter);
          card.addEventListener("blur", onLeave);
        } else {
          card.addEventListener("click", toggle);
        }
        card.addEventListener("keydown", onKey);

        cleanups.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
          card.removeEventListener("focus", onEnter);
          card.removeEventListener("blur", onLeave);
          card.removeEventListener("click", toggle);
          card.removeEventListener("keydown", onKey);
          card.classList.remove("is-active");
        });
      });

      // Touch devices: tap outside closes the open card
      if (!canHover) {
        const onDocClick = (e: MouseEvent) => {
          if (!root.contains(e.target as Node)) setActive(null);
        };
        document.addEventListener("click", onDocClick);
        cleanups.push(() => document.removeEventListener("click", onDocClick));
      }
    }, root);

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section className="faq" id="faq" ref={rootRef}>
      <h2 className="faq-title" aria-label="Still got help?">
        <span className="faq-title-line faq-title-static" aria-hidden="true">
          Still need
        </span>
        <span className="faq-title-line" aria-hidden="true">
          <span className="faq-title-typed"></span>
          <span className="faq-caret"></span>
        </span>
      </h2>

      <div className="faq-grid">
        {faqs.map((item) => (
          <article
            key={item.num}
            className="faq-card"
            tabIndex={0}
            data-accent={item.accent}
            data-align="right"
          >
            <span className="faq-num">{item.num}</span>
            <p className="faq-q">{item.q}</p>
            <p className="faq-a">{item.a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}