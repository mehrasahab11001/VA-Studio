import Link from "next/link";
import TiltCard from "./TiltCard";

export function Cover({ project, ratio }) {
  const initials = project.title.split(" ").map((w) => w[0]).join("").slice(0, 2);
  return (
    <div className="cover" style={ratio ? { aspectRatio: ratio } : undefined}>
      {project.cover ? (
        <img src={project.cover} alt={`${project.title} cover`} loading="lazy" />
      ) : (
        <div className="cover-ph" aria-hidden="true">
          <span>{initials}</span>
          <small>{project.client}</small>
        </div>
      )}
    </div>
  );
}

export default function ProjectCard({ project, wide = false }) {
  return (
    <TiltCard className={`card project ${wide ? "wide" : ""}`} max={6}>
      <Link href={`/projects/${project.slug}`} className="project-media" tabIndex={-1} aria-hidden="true">
        <Cover project={project} />
        {project.metric && <span className="metric-pill">{project.metric}</span>}
        <span className="view-pill">View case study</span>
      </Link>
      <div className="project-body">
        <div className="tags">
          <span className="tag">{project.category === "website" ? "Website" : "Social media"}</span>
          <span className="tag tag-dim">{project.year}</span>
          {project.metric && <span className="tag tag-metric">{project.metric}</span>}
        </div>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p className="muted">{project.summary}</p>
        <div className="project-links">
          <Link className="link-arrow" href={`/projects/${project.slug}`}>
            Case study <span aria-hidden="true">→</span>
          </Link>
          <a className="link-dim" href={project.live} target="_blank" rel="noopener noreferrer">
            {project.category === "website" ? "Live site" : "View profile"} ↗
          </a>
        </div>
      </div>
    </TiltCard>
  );
}
