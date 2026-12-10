import SplitText from "./SplitText";

/** Big sentence whose words light up as you scroll. */
export default function Statement() {
  return (
    <section className="section statement">
      <div className="container">
        <SplitText
          as="p"
          scrub
          className="statement-text"
          text="We build websites that look sharp and run fast, and we keep your social feeds active, on brand and growing."
        />
      </div>
    </section>
  );
}
