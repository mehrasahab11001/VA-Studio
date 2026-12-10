"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/**
 * Intro screen on first home visit. Sets window.__ready and fires
 * "preloader:done" so the hero can start its entrance animation.
 * On subsequent SPA navigations back to "/", it skips immediately.
 */
export default function Preloader() {
  const root = useRef(null);
  const count = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const done = () => {
      window.__ready = true;
      window.dispatchEvent(new Event("preloader:done"));
    };

    if (window.__ready || prefersReducedMotion()) {
      el.style.display = "none";
      done();
      return;
    }

    document.documentElement.classList.add("is-loading");
    window.__lenis?.stop();

    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.classList.remove("is-loading");
          window.__lenis?.start();
          if (root.current) root.current.style.display = "none";
        },
      });
      tl.from(".pre-logo", { scale: 0.6, opacity: 0, rotateY: -70, duration: 0.9, ease: "back.out(1.6)" })
        .to(obj, {
          v: 100, duration: 1.4, ease: "power2.inOut",
          onUpdate: () => { if (count.current) count.current.textContent = Math.round(obj.v); },
        }, 0.2)
        .to(".pre-bar-fill", { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0.2)
        .to(".pre-content", { opacity: 0, y: -30, duration: 0.45, ease: "power2.in" })
        .add(done, "-=0.1")
        .to(el, { yPercent: -100, duration: 0.95, ease: "power4.inOut" }, "<");
    }, root);

    return () => {
      ctx.revert();
      document.documentElement.classList.remove("is-loading");
      window.__lenis?.start();
    };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pre-content">
        <div className="pre-logo">
          <img src="/logo.png" alt="" />
        </div>
        <div className="pre-meta">
          <span>Loading</span>
          <span><b ref={count}>0</b>%</span>
        </div>
        <div className="pre-bar"><div className="pre-bar-fill" /></div>
      </div>
    </div>
  );
}
