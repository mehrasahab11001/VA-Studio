"use client";

import { useEffect, useRef } from "react";
import { gsap, canHover } from "@/lib/gsap";

/**
 * 3D tilt card: rotates toward the pointer with a moving light glare.
 * Only active on devices with a real pointer (no jitter on touch).
 */
export default function TiltCard({ children, className = "", max = 9, as: Tag = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" });
    gsap.set(el, { transformPerspective: 900, transformStyle: "preserve-3d" });

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * max * 2);
      rx(-(py - 0.5) * max * 2);
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    };
    const leave = () => { rx(0); ry(0); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [max]);

  return (
    <Tag ref={ref} className={`tilt ${className}`}>
      {children}
      <span className="glare" aria-hidden="true" />
    </Tag>
  );
}
