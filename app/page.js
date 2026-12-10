import Link from "next/link";
import Preloader from "@/components/Preloader";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Statement from "@/components/Statement";
import CtaBanner from "@/components/CtaBanner";
import SplitText from "@/components/SplitText";
import TiltCard from "@/components/TiltCard";
import { testimonials, tools } from "@/data/site";

export default function Home() {
  return (
    <>
      <Preloader />
      <main>
        <Hero />

        <div className="marquees">
          <Marquee
            items={["Website Engineering", "Social Growth", "Design Systems", "Reels & Content", "Motion"]}
            outline
            size="lg"
          />
          <Marquee items={tools} reverse size="sm" speed={50} />
        </div>

        <Services />
        <Projects featuredOnly />
        <Statement />

        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow" data-reveal="fade">03 / Client impact</div>
                <SplitText as="h2" className="h2" text="Trusted by founders who care about craft." />
              </div>
              <Link className="link-arrow" href="/about" data-reveal="left">
                Meet the studio duo <span aria-hidden="true">→</span>
              </Link>
            </div>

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
    </>
  );
}
