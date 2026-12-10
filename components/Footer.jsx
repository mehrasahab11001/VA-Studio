import Link from "next/link";
import { site } from "@/data/site";
import SplitText from "./SplitText";
import Logo from "./Logo";

const pages = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p className="muted footer-tagline">
              {site.tagline}. Fast websites and consistent social growth, built by two specialists.
            </p>
            <div className="footer-status">
              <span className="dot" />
              <span>{site.availability} · {site.location}</span>
            </div>
          </div>

          <div className="footer-cols">
            <div>
              <div className="footer-col-title">Navigation</div>
              <ul className="footer-col-list">
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href}>{p.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="footer-col-title">Connect</div>
              <ul className="footer-col-list">
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <SplitText as="div" className="footer-big" text={site.studio} by="char" />

        <div className="footer-row">
          <span>&copy; {new Date().getFullYear()} {site.studio}. All rights reserved.</span>
          <div className="footer-links">
            <Link href="/services">Capabilities</Link>
            <Link href="/work">Case Studies</Link>
            <Link href="/contact">Start a project</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
