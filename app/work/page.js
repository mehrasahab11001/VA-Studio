import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";
import CtaBanner from "@/components/CtaBanner";
import { site } from "@/data/site";

export const metadata = {
  title: "Work & Case Studies",
  description: "Selected website development and social media management case studies by VA Studio.",
};

export default function WorkPage() {
  return (
    <main>
      <PageHeader
        crumb="Work"
        badge={site.availability}
        eyebrow="Portfolio / Case Studies"
        title="Websites and campaigns built to move metrics."
        accent={["move", "metrics."]}
        lead="Every engagement pairs sharp positioning with measurable speed, clarity, and audience retention. Filter by discipline or open a full case study."
      />
      <Projects showHeading={false} />
      <CtaBanner
        title="Want results like these for your brand?"
        text="Send us your goals or current links—we'll audit where the biggest wins are and reply within 24 hours."
        secondaryLabel="View our services"
        secondaryHref="/services"
      />
    </main>
  );
}
