import { gapSignals } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function GapSignals() {
  return (
    <section id="approach" className="py-20 md:py-28">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="Why generic courses fail enterprise teams"
          title="We start with a diagnosis, not a syllabus."
          description="Off-the-shelf platforms sell content. We sell a measured change in what your team can ship, starting with a look at where the gap actually is."
        />

        <div className="grid gap-10 md:grid-cols-3">
          {gapSignals.map((signal) => (
            <div key={signal.id} className="flex flex-col gap-4 border-t border-rule pt-6">
              <span className="font-mono text-xs text-brass">{signal.id}</span>
              <h3 className="font-display text-xl text-ink">{signal.title}</h3>
              <p className="text-ink-soft leading-relaxed">{signal.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
