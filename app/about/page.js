import PageHeader from "@/components/PageHeader";
import Team from "@/components/Team";
import CtaBanner from "@/components/CtaBanner";
import SplitText from "@/components/SplitText";
import TiltCard from "@/components/TiltCard";
import { principles, site, stats, testimonials } from "@/data/site";

export const metadata = {
  title: "About Us",
  description: "Meet the two-person web development and social media studio behind VA Studio.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        crumb="About"
        badge={site.location}
        eyebrow="The studio"
        title="Two specialists. One cohesive digital presence."
        accent={["One", "cohesive"]}
        lead="Traditional agencies separate the people who build your website from the people who run your social feeds. We keep both under one roof so your brand speaks one clear language."
      />

      <section className="section section-tight">
        <div className="container">
          <div className="stats-strip card" data-stagger>
            {stats.map((s) => (
              <div className="stats-strip-item" key={s.label}>
                <strong>{s.value}{s.suffix}</strong>
                <span className="muted">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Team showHeading={false} />

      <section className="section section-alt">
        <div className="container">
          <div className="eyebrow" data-reveal="fade">How we think</div>
          <SplitText as="h2" className="h2" text="Why founders choose a focused duo." />

          <div className="grid-2" data-stagger>
            {principles.map((pr) => (
              <TiltCard key={pr.no} className="card principle-card" max={5}>
                <span className="principle-no">{pr.no}</span>
                <h3>{pr.title}</h3>
                <p className="muted">{pr.text}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="eyebrow" data-reveal="fade">Kind words</div>
          <SplitText as="h2" className="h2" text="What partners say after shipping." />

          <div className="grid-2" data-stagger>
            {testimonials.map((t) => (
              <TiltCard key={t.author} className="card quote-card" max={5}>
                <span className="quote-mark" aria-hidden="true">“</span>
                <p className="quote-text">{t.quote}</p>
                <div className="quote-author">
                  <strong>{t.author}</strong>
                  <span className="muted">{t.role}</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
