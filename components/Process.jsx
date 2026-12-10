import { process } from "@/data/site";
import SplitText from "./SplitText";

export default function Process() {
  return (
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="eyebrow" data-reveal="fade">03 / Process</div>
        <SplitText as="h2" className="h2" text="Simple, clear, on time." />

        <div className="steps">
          <div className="steps-rail" aria-hidden="true">
            <i data-line />
          </div>
          <ol className="steps-list">
          {process.map((s, i) => (
            <li className="step" key={s.title} data-reveal={i % 2 ? "right" : "left"}>
              <span className="step-no">0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
