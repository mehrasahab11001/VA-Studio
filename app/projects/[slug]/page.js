import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import SplitText from "@/components/SplitText";
import Magnetic from "@/components/Magnetic";
import { Cover } from "@/components/ProjectCard";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = projects.find((x) => x.slug === params.slug);
  return { title: p ? `${p.title} · Case study` : "Project" };
}

export default function ProjectPage({ params }) {
  const i = projects.findIndex((p) => p.slug === params.slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="detail">
      <div className="container">
        <Link href="/work" className="back" data-page-enter>← Back to all projects</Link>

        <div className="detail-head">
          <div className="detail-title">
            <div className="tags" data-page-enter>
              <span className="tag">{p.category === "website" ? "Website" : "Social media"}</span>
              <span className="tag tag-dim">{p.year}</span>
              {p.metric && <span className="tag tag-metric">{p.metric}</span>}
            </div>
            <SplitText as="h1" className="h1" text={p.title} by="char" immediate />
            <p className="lead muted" data-page-enter>{p.summary}</p>
          </div>
          <div data-page-enter>
            <Magnetic>
              <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">
                {p.category === "website" ? "Visit live site" : "View profile"} ↗
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="detail-cover" data-reveal="scale">
          <div className="parallax-wrap">
            <div data-parallax="0.12" className="parallax-inner">
              <Cover project={p} ratio="21 / 10" />
            </div>
          </div>
        </div>

        <dl className="meta card" data-reveal>
          <div><dt>Client</dt><dd>{p.client}</dd></div>
          <div><dt>Our role</dt><dd>{p.role}</dd></div>
          <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
          <div><dt>Stack & tools</dt><dd>{p.stack.join(", ")}</dd></div>
        </dl>

        <div className="detail-text">
          <div>
            <div className="eyebrow">The brief & outcome</div>
            <h2 className="h3">What we built and why it worked</h2>
            {p.deliverables && (
              <div className="detail-deliverables">
                <small className="muted">Deliverables</small>
                <div className="tags">
                  {p.deliverables.map((d) => (
                    <span className="tag tag-dim" key={d}>{d}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="prose">
            {p.description.map((t, k) => (
              <p key={k} data-reveal>{t}</p>
            ))}
          </div>
        </div>

        {p.gallery.length > 0 && (
          <div className="gallery" data-stagger>
            {p.gallery.map((src) => (
              <img key={src} src={src} alt="" loading="lazy" />
            ))}
          </div>
        )}

        <Link href={`/projects/${next.slug}`} className="next card" data-reveal>
          <div>
            <small>Next case study</small>
            <strong>{next.title}</strong>
          </div>
          <span className="btn">View case study →</span>
        </Link>
      </div>
    </main>
  );
}
