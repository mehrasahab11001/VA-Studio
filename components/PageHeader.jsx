import Link from "next/link";
import SplitText from "./SplitText";

/** Reusable animated header for inner pages (/work, /services, /about, /contact). */
export default function PageHeader({ eyebrow, title, accent = [], lead, badge, crumb }) {
  return (
    <section className="page-header">
      <div className="container">
        <div className="page-header-top" data-page-enter>
          {crumb ? (
            <div className="crumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>{crumb}</span>
            </div>
          ) : null}
          {badge ? (
            <div className="hero-badge page-badge">
              <span className="dot" />
              {badge}
            </div>
          ) : null}
        </div>

        <div className="eyebrow" data-page-enter>{eyebrow}</div>
        <SplitText as="h1" className="h1 page-title" text={title} by="word" accent={accent} immediate />
        {lead ? <p className="lead muted" data-page-enter>{lead}</p> : null}
      </div>
    </section>
  );
}
