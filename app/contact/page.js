import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";
import FaqAccordion from "@/components/FaqAccordion";
import SplitText from "@/components/SplitText";
import { faqs, site } from "@/data/site";

export const metadata = {
  title: "Start a Project",
  description: "Get in touch with VA Studio for custom website development or social media management.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        crumb="Contact"
        badge={site.availability}
        eyebrow="Start a conversation"
        title="Let's build something people remember."
        accent={["people", "remember."]}
        lead="Fill out the brief below or message us directly on WhatsApp. No sales reps—you'll hear straight back from Vihaan and Aanya."
      />

      <Contact standalone />

      <section className="section">
        <div className="container">
          <div className="eyebrow" data-reveal="fade">Before you reach out</div>
          <SplitText as="h2" className="h2" text="Quick answers on timelines & kickoff." />
          <FaqAccordion items={faqs.slice(0, 3)} />
        </div>
      </section>
    </main>
  );
}
