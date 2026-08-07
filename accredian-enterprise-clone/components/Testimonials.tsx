import { testimonials } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section id="stories" className="py-20 md:py-28">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="From L&D leaders and CTOs"
          title="What changes after a cohort ships."
          align="center"
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col gap-6 border border-rule p-6 bg-paper/60"
            >
              <blockquote className="font-display text-lg italic leading-relaxed text-ink">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-auto font-mono text-xs text-ink-soft">
                <span className="text-ink">{t.name}</span>
                <br />
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
