"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { projects } from "@/data/site";
import SplitText from "./SplitText";
import ProjectCard from "./ProjectCard";

const filters = [
  { id: "all", label: "All work" },
  { id: "website", label: "Websites" },
  { id: "social", label: "Social media" },
];

export default function Projects({ featuredOnly = false, showHeading = true }) {
  const [filter, setFilter] = useState("all");
  const grid = useRef(null);
  const first = useRef(true);

  const source = featuredOnly ? projects.filter((p) => p.featured).slice(0, 3) : projects;
  const list = featuredOnly ? source : source.filter((p) => filter === "all" || p.category === filter);

  // Animate cards in whenever the filter changes
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const cards = grid.current?.children;
    if (!cards) return;
    gsap.fromTo(
      cards,
      { y: 36, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.08, ease: "power3.out", clearProps: "opacity,transform" }
    );
    ScrollTrigger.refresh();
  }, [filter]);

  return (
    <section id="work" className={showHeading ? "section" : "section section-tight"}>
      <div className="container">
        {showHeading ? (
          <div className="section-head">
            <div>
              <div className="eyebrow" data-reveal="fade">02 / Selected work</div>
              <SplitText as="h2" className="h2" text="Work built to perform." />
            </div>
            {featuredOnly ? (
              <Link className="link-arrow" href="/work" data-reveal="left">
                View all {projects.length} case studies <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <div className="filters" role="group" aria-label="Filter projects" data-reveal="left">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    className={`chip ${filter === f.id ? "is-active" : ""}`}
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="filters-row" data-page-enter>
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((f) => (
                <button
                  key={f.id}
                  className={`chip ${filter === f.id ? "is-active" : ""}`}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="muted filters-count">
              Showing {list.length} {list.length === 1 ? "project" : "projects"}
            </span>
          </div>
        )}

        <div className="projects-grid" ref={grid} data-stagger>
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} wide={(featuredOnly || filter === "all") && i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
