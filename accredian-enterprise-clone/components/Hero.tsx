import Button from "./Button";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ledger-lines">
      <div className="container-page grid gap-12 py-20 md:py-28 md:grid-cols-[1.2fr_0.8fr] items-end">
        <div className="flex flex-col gap-8">
          <span className="eyebrow">Enterprise upskilling, co-crafted with IIT / IIM faculty</span>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.05] text-ink max-w-xl">
            Training your teams remember,{" "}
            <span className="italic text-brass">recorded</span> in outcomes, not attendance.
          </h1>
          <p className="text-ink-soft text-lg leading-relaxed max-w-lg">
            We build Generative AI, data science, and leadership tracks around your actual
            stack and delivery gaps, then hand you a transcript your CTO and your HR
            director can both read.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href="#lead">Talk to our team</Button>
            <Button href="#tracks" variant="ghost">
              See the tracks
            </Button>
          </div>
        </div>

        <div className="border border-rule bg-paper/70 p-6 md:p-8">
          <p className="eyebrow mb-4">Sample transcript entry</p>
          <dl className="flex flex-col gap-4 font-mono text-sm text-ink-soft">
            <div className="flex justify-between border-b border-rule pb-3">
              <dt>Cohort</dt>
              <dd className="text-ink">GenAI Engineering — Q3</dd>
            </div>
            <div className="flex justify-between border-b border-rule pb-3">
              <dt>Enrolled</dt>
              <dd className="text-ink">142 engineers</dd>
            </div>
            <div className="flex justify-between border-b border-rule pb-3">
              <dt>Completion</dt>
              <dd className="text-moss">91%</dd>
            </div>
            <div className="flex justify-between">
              <dt>Capstones shipped</dt>
              <dd className="text-ink">to production: 6</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
