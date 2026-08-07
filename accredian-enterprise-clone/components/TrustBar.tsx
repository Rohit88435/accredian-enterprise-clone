import { trustedBy } from "@/lib/data";

export default function TrustBar() {
  return (
    <section className="rule bg-paper-dim/50 py-8">
      <div className="container-page">
        <p className="eyebrow mb-6">Trusted by learning & engineering leaders at</p>
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {trustedBy.map((name) => (
            <span key={name} className="font-display text-lg text-ink-soft/70 italic">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
