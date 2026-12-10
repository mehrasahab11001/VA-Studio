"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Global motion controller.
 *  1) Lenis smooth scrolling wired into GSAP's ticker
 *  2) Immediate above-the-fold page entrance animations on route change
 *  3) Declarative scroll animations driven by data-attributes:
 *     data-page-enter="up|fade"  (immediate on route mount)
 *     data-reveal="up|left|right|scale|fade"   data-delay="0.2"
 *     data-stagger        (animates direct children)
 *     data-split="word|char"  (needs <SplitText/>)
 *     data-scrub          (words light up while scrolling)
 *     data-parallax="0.3" (element drifts while scrolling)
 *     data-line           (a line that draws with scroll)
 */
export default function Motion() {
  const pathname = usePathname();

  // 1) Smooth scroll (once)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  // 2) Route & scroll animations (re-run on route change)
  useEffect(() => {
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });

    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      // Scroll progress bar (always on)
      gsap.set(".scroll-progress", { scaleX: 0 });
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });

      if (reduce) return;

      // Above-the-fold page header choreography
      const pageSplits = gsap.utils.toArray("[data-page-split]");
      pageSplits.forEach((el) => {
        const isChar = el.dataset.pageSplit === "char";
        const parts = el.querySelectorAll(isChar ? ".char" : ".word-inner");
        gsap.from(parts, {
          yPercent: 115,
          rotate: 4,
          duration: 1.05,
          ease: "power4.out",
          stagger: isChar ? 0.018 : 0.055,
          clearProps: "transform",
        });
      });

      const pageEnters = gsap.utils.toArray("[data-page-enter]");
      if (pageEnters.length) {
        gsap.from(pageEnters, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          delay: 0.12,
          ease: "power3.out",
          clearProps: "opacity,transform",
        });
      }

      // Reveal on scroll
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        const type = el.dataset.reveal || "up";
        const delay = parseFloat(el.dataset.delay || 0);
        const from =
          type === "scale" ? { scale: 0.92, opacity: 0 }
          : type === "left" ? { x: -56, opacity: 0 }
          : type === "right" ? { x: 56, opacity: 0 }
          : type === "fade" ? { opacity: 0 }
          : { y: 48, opacity: 0 };
        gsap.from(el, {
          ...from,
          duration: 0.95,
          delay,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Stagger children
      gsap.utils.toArray("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 44,
          opacity: 0,
          scale: 0.98,
          duration: 0.85,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: group, start: "top 88%", once: true },
        });
      });

      // Split text (mask reveal)
      gsap.utils.toArray("[data-split]").forEach((el) => {
        const isChar = el.dataset.split === "char";
        const parts = el.querySelectorAll(isChar ? ".char" : ".word-inner");
        gsap.from(parts, {
          yPercent: 115,
          rotate: 4,
          duration: 1.05,
          ease: "power4.out",
          stagger: isChar ? 0.02 : 0.06,
          clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Scrubbed word highlight
      gsap.utils.toArray("[data-scrub]").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".word-inner"),
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.12,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
          }
        );
      });

      // Parallax drift
      gsap.utils.toArray("[data-parallax]").forEach((el) => {
        const s = parseFloat(el.dataset.parallax || 0.2);
        gsap.fromTo(
          el,
          { y: -80 * s * 2 },
          {
            y: 80 * s * 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          }
        );
      });

      // Drawing line
      gsap.utils.toArray("[data-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 55%", scrub: true },
          }
        );
      });
    });

    const r1 = setTimeout(() => ScrollTrigger.refresh(), 160);
    const r2 = setTimeout(() => ScrollTrigger.refresh(), 520);
    return () => {
      clearTimeout(r1);
      clearTimeout(r2);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
