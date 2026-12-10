"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import Logo from "./Logo";
import Magnetic from "./Magnetic";

const links = [
  { href: "/work", label: "Work", match: (p) => p === "/work" || p.startsWith("/projects") },
  { href: "/services", label: "Services", match: (p) => p === "/services" },
  { href: "/about", label: "About", match: (p) => p === "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const bar = useRef(null);
  const menu = useRef(null);
  const [open, setOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Hide on scroll down, show on scroll up, glass background after 40px
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        bar.current?.classList.toggle("is-solid", y > 40);
        gsap.to(bar.current, {
          yPercent: self.direction === 1 && y > 300 ? -110 : 0,
          duration: 0.4,
          ease: "power3.out",
          overwrite: true,
        });
      },
    });
    return () => st.kill();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    const m = menu.current;
    if (!m) return;
    if (open) {
      window.__lenis?.stop();
      document.documentElement.classList.add("menu-open");
      gsap.set(m, { display: "flex" });
      gsap.fromTo(
        m,
        { clipPath: "circle(0% at calc(100% - 44px) 44px)" },
        { clipPath: "circle(150% at calc(100% - 44px) 44px)", duration: 0.75, ease: "power3.inOut" }
      );
      gsap.fromTo(
        m.querySelectorAll(".m-link"),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.65, delay: 0.2, ease: "power3.out" }
      );
    } else {
      window.__lenis?.start();
      document.documentElement.classList.remove("menu-open");
      gsap.to(m, {
        clipPath: "circle(0% at calc(100% - 44px) 44px)",
        duration: 0.45,
        ease: "power3.inOut",
        onComplete: () => gsap.set(m, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <header ref={bar} className="nav">
        <div className="container nav-in">
          <Logo />
          <nav className="nav-links" aria-label="Main">
            {links.map((l) => {
              const active = l.match(pathname);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={active ? "is-active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {l.label}
                </Link>
              );
            })}
            <Magnetic>
              <Link
                className={`btn btn-sm ${pathname === "/contact" ? "is-current" : ""}`}
                href="/contact"
              >
                Start a project
              </Link>
            </Magnetic>
          </nav>
          <button
            className="burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div ref={menu} className="mobile-menu" style={{ display: "none" }}>
        <Link href="/" className={`m-link ${pathname === "/" ? "is-active" : ""}`} onClick={() => setOpen(false)}>
          <small>01</small>Home
        </Link>
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            className={`m-link ${l.match(pathname) ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            <small>0{i + 2}</small>{l.label}
          </Link>
        ))}
        <Link className="btn m-link" href="/contact" onClick={() => setOpen(false)}>
          Start a project
        </Link>
      </div>
    </>
  );
}
