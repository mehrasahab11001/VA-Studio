import Link from "next/link";
import SplitText from "./SplitText";
import Magnetic from "./Magnetic";

export default function CtaBanner({
  eyebrow = "Ready when you are",
  title = "Let's build something people remember.",
  text = "Tell us what you're launching or growing. We'll reply within 24 hours with a clear plan, timeline, and estimate.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
  secondaryLabel = "Explore our work",
  secondaryHref = "/work",
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner card" data-reveal="scale">
          <div className="cta-copy">
            <div className="eyebrow">{eyebrow}</div>
            <SplitText as="h2" className="h2" text={title} />
            <p className="lead muted">{text}</p>
          </div>
          <div className="cta-actions">
            <Magnetic>
              <Link className="btn" href={primaryHref}>
                {primaryLabel}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link className="btn btn-ghost" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
