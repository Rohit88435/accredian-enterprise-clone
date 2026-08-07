import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section id="outcomes" className="py-20 md:py-28 rule">
      <div className="container-page">
        <span className="eyebrow">The numbers behind the transcript</span>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-display text-4xl md:text-5xl text-ink">{stat.value}</span>
              <p className="text-sm text-ink-soft leading-relaxed max-w-[22ch]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
