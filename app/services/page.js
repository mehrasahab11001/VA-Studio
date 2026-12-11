import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Process from "@/components/Process";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import SplitText from "@/components/SplitText";
import TiltCard from "@/components/TiltCard";
import Magnetic from "@/components/Magnetic";
import { faqs, packages, site } from "@/data/site";

export const metadata = {
  title: "Services & Process",
  description: "Custom Next.js website development, social media management retainers, and our 4-step delivery process.",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader
        crumb="Services"
        badge={site.availability}
        eyebrow="Capabilities"
        title="Everything needed to launch and grow online."
        accent={["launch", "and", "grow"]}
        lead="Hire us for a focused website sprint, an ongoing social media engine, or both working side-by-side under one roof."
      />

      <Services detailed />

      {/* <section className="section">
        <div className="container">
          <div className="eyebrow" data-reveal="fade">02 / Engagement models</div>
          <SplitText as="h2" className="h2" text="Clear scopes, transparent investment." />
          <p className="lead muted" data-reveal>
            No bloated agency retainers or surprise add-ons. Pick the track that fits your current stage.
          </p>

          <div className="grid-3" data-stagger>
            {packages.map((pkg) => (
              <TiltCard
                key={pkg.name}
                className={`card pkg-card ${pkg.featured ? "is-featured" : ""}`}
                max={6}
              >
                <div className="pkg-head">
                  <span className="tag">{pkg.badge}</span>
                  <span className="pkg-period muted">{pkg.period}</span>
                </div>
                <h3>{pkg.name}</h3>
                <div className="pkg-price">{pkg.price}</div>
                <p className="muted">{pkg.summary}</p>
                <ul className="ticks">
                  {pkg.features.map((f) => (
                    <li key={f}><span aria-hidden="true">✓</span>{f}</li>
                  ))}
                </ul>
                <div className="pkg-cta">
                  <Magnetic strength={0.2}>
                    <Link className={`btn btn-block ${pkg.featured ? "" : "btn-ghost"}`} href="/contact">
                      {pkg.cta}
                    </Link>
                  </Magnetic>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section> */}

      <Process />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow" data-reveal="fade">03 / FAQ</div>
              <SplitText as="h2" className="h2" text="Common questions, answered." />
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
