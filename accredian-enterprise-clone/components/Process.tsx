import { processSteps } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Process() {
  return (
    <section className="py-20 md:py-28 bg-paper-dim/40">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="How an engagement runs"
          title="Four checkpoints, start to transcript."
        />

        <ol className="grid gap-8 md:grid-cols-4">
          {processSteps.map((item, index) => (
            <li key={item.step} className="flex flex-col gap-3">
              <span className="font-mono text-xs text-brass">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-lg text-ink">{item.step}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
