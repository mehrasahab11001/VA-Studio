import Link from "next/link";
import { services } from "@/data/site";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

const icons = {
  web: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  social: <path d="M3 11v3a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1zM16 8a5 5 0 010 8M19 5a9 9 0 010 14" />,
};

export default function Services({ detailed = false }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow" data-reveal="fade">01 / Capabilities</div>
            <SplitText as="h2" className="h2" text="Two disciplines, one aligned studio." />
          </div>
          {!detailed && (
            <Link className="link-arrow" href="/services" data-reveal="left">
              Explore full scope & pricing <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="grid-2" data-stagger>
          {services.map((s) => (
            <TiltCard key={s.id} className="card service">
              <div className="service-top">
                <div className="icon-box">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {icons[s.id]}
                  </svg>
                </div>
                <span className="tag">{s.tag}</span>
              </div>

              <h3>{s.title}</h3>
              <p className="muted">{s.text}</p>

              <ul className="ticks">
                {s.points.map((p) => (
                  <li key={p}><span aria-hidden="true">✓</span>{p}</li>
                ))}
              </ul>

              {detailed && (
                <div className="service-meta">
                  <div>
                    <small>Typical cadence</small>
                    <strong>{s.timeline}</strong>
                  </div>
                  <div>
                    <small>Best suited for</small>
                    <strong>{s.idealFor}</strong>
                  </div>
                  {s.deliverables && (
                    <div className="service-deliverables">
                      <small>Key deliverables</small>
                      <div className="tags">
                        {s.deliverables.map((d) => (
                          <span className="tag tag-dim" key={d}>{d}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <Link className="link-arrow" href={detailed ? "/contact" : "/services"}>
                {detailed ? "Start with this service" : s.cta} <span aria-hidden="true">→</span>
              </Link>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
