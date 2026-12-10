import { team } from "@/data/site";
import SplitText from "./SplitText";
import TiltCard from "./TiltCard";

export default function Team({ showHeading = true }) {
  return (
    <section id="team" className="section">
      <div className="container">
        {showHeading && (
          <>
            <div className="eyebrow" data-reveal="fade">04 / The duo</div>
            <SplitText as="h2" className="h2" text="Two specialists, zero bloat." />
            <p className="lead muted" data-reveal>
              One builds the product and web architecture, the other runs your content and social growth.
              You get senior execution from day one.
            </p>
          </>
        )}

        <div className="grid-2" data-stagger>
          {team.map((p) => (
            <TiltCard key={p.name} className="card person" max={7}>
              <div className="person-photo">
                {p.photo ? (
                  <img src={p.photo} alt={p.name} loading="lazy" />
                ) : (
                  <div className="cover-ph" aria-hidden="true">
                    <span>{p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>
                    <small>{p.role}</small>
                  </div>
                )}
              </div>
              <div className="person-body">
                <span className="tag">{p.role}</span>
                <h3>{p.name}</h3>
                <p className="muted">{p.bio}</p>
                {p.skills && (
                  <div className="tags">
                    {p.skills.map((sk) => (
                      <span className="tag tag-dim" key={sk}>{sk}</span>
                    ))}
                  </div>
                )}
                <div className="project-links">
                  {p.links.map((l, i) => (
                    <a
                      key={l.label}
                      className={i === 0 ? "link-arrow" : "link-dim"}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {l.label}{i === 0 ? " ↗" : ""}
                    </a>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
