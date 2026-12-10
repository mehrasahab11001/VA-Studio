"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { site, stats } from "@/data/site";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function Hero() {
  const root = useRef(null);

  useEffect(() => {
    let played = false;
    const ctx = gsap.context(() => {}, root);

    const play = () => {
      if (played || !root.current) return;
      played = true;

      const reduce = prefersReducedMotion();
      if (reduce) {
        root.current.querySelectorAll("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count + (el.dataset.suffix || "");
        });
        return;
      }

      ctx.add(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-title .char", {
          yPercent: 120,
          rotate: 6,
          duration: 1.15,
          stagger: 0.016,
          clearProps: "transform",
        })
          .from(".hero-badge", { y: 26, opacity: 0, duration: 0.85, clearProps: "opacity,transform" }, 0)
          .from(".hero-sub", { y: 32, opacity: 0, duration: 0.95, clearProps: "opacity,transform" }, 0.42)
          .from(".hero-cta > *", { y: 28, opacity: 0, stagger: 0.1, duration: 0.85, clearProps: "opacity,transform" }, 0.58)
          .from(".hero-stat", { y: 28, opacity: 0, stagger: 0.1, duration: 0.85, clearProps: "opacity,transform" }, 0.72)
          .from(".hero-stage", { opacity: 0, scale: 0.92, duration: 1.3, clearProps: "opacity,transform" }, 0.18)
          .from(".hero-chip", { y: 36, opacity: 0, scale: 0.84, stagger: 0.14, duration: 0.95, ease: "back.out(1.6)", clearProps: "opacity,scale" }, 0.85)
          .from(".scroll-hint", { opacity: 0, y: 18, duration: 0.75, clearProps: "opacity,transform" }, 1.15);

        root.current.querySelectorAll("[data-count]").forEach((el) => {
          const o = { v: 0 };
          gsap.to(o, {
            v: parseFloat(el.dataset.count),
            duration: 1.9,
            delay: 0.75,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(o.v) + (el.dataset.suffix || "");
            },
          });
        });

        // Chips float continuously
        gsap.to(".hero-chip.c1", { y: -14, duration: 2.6, yoyo: true, repeat: -1, ease: "sine.inOut" });
        gsap.to(".hero-chip.c2", { y: 14, duration: 3.1, yoyo: true, repeat: -1, ease: "sine.inOut" });

        // Hero scrolls away with depth
        gsap.to(".hero-copy", {
          yPercent: -16,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    };

    if (window.__ready || prefersReducedMotion()) play();
    else window.addEventListener("preloader:done", play, { once: true });

    return () => {
      window.removeEventListener("preloader:done", play);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="hero" id="top">
      <div className="container hero-in">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="dot" />
            {site.availability}
          </div>
          <h1 className="hero-title">
            <SplitText text="Websites that" by="char" animate={false} as="span" className="block" />
            <SplitText text="win clients." by="char" animate={false} as="span" className="block" accent={["win", "clients."]} />
            <SplitText text="Socials that keep them." by="char" animate={false} as="span" className="block" />
          </h1>
          <p className="hero-sub">
            We&apos;re {site.studio}—a focused two-person studio combining high-speed Next.js web
            engineering with scroll-stopping social media management, end to end.
          </p>
          <div className="hero-cta">
            <Magnetic>
              <Link className="btn" href="/work">
                Explore our work
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link className="btn btn-ghost" href="/contact">
                Start a project
              </Link>
            </Magnetic>
          </div>
          <dl className="hero-stats">
            {stats.map((s) => (
              <div className="hero-stat" key={s.label}>
                <dt data-count={s.value} data-suffix={s.suffix}>0{s.suffix}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="hero-glow" />
          <HeroScene />
          <div className="hero-chip c1"><b>Web</b> Engineering · 99+ Perf</div>
          <div className="hero-chip c2"><b>Social</b> Growth · 3x Reach</div>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true"><span>Scroll</span><i /></div>
    </section>
  );
}
