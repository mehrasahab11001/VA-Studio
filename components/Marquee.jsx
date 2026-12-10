"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Infinite scrolling text. Speeds up with scroll velocity and flips
 * direction when you scroll the other way.
 *
 * <Marquee items={["Websites","Social"]} reverse outline />
 */
export default function Marquee({ items, reverse = false, outline = false, speed = 40, size = "lg" }) {
  const track = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const el = track.current;
    const base = reverse ? -1 : 1;
    // Track holds two identical halves; moving -50% loops seamlessly
    const tween = gsap.to(el, { xPercent: -50, ease: "none", duration: speed, repeat: -1 });
    tween.progress(0.5);
    tween.timeScale(base);

    const st = ScrollTrigger.create({
      onUpdate(self) {
        const dir = self.direction * base;
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 7);
        gsap.to(tween, {
          timeScale: dir * boost, duration: 0.25, overwrite: true,
          onComplete: () => gsap.to(tween, { timeScale: dir, duration: 1.2 }),
        });
      },
    });
    return () => { st.kill(); tween.kill(); };
  }, [reverse, speed]);

  const row = items.map((t, i) => (
    <span className="mq-item" key={i}>
      <span className={outline ? "mq-text outline" : "mq-text"}>{t}</span>
      <span className="mq-star" aria-hidden="true">✦</span>
    </span>
  ));

  return (
    <div className={`marquee ${size}`} aria-hidden="true">
      <div className="mq-track" ref={track}>
        <div className="mq-half">{row}</div>
        <div className="mq-half">{row}</div>
      </div>
    </div>
  );
}
