import { tracks } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Tracks() {
  return (
    <section id="tracks" className="bg-midnight text-paper py-20 md:py-28">
      <div className="container-page flex flex-col gap-14">
        <SectionHeading
          eyebrow="Three tracks, one transcript"
          title="Programs built around where your people are, not a fixed curriculum."
          description="Every track is co-designed with your leads and graded like a real transcript: modules, mentorship, and a capstone that ships."
        />

        <div className="flex flex-col border-t border-paper/15">
          {tracks.map((track) => (
            <div
              key={track.code}
              className="grid gap-4 md:grid-cols-[140px_1fr_1fr] items-start py-8 border-b border-paper/15"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs text-brass-light">{track.code}</span>
                <span className="stamp px-3 py-1 text-xs w-fit border-paper/30 text-paper/80">
                  {track.grade}
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl">{track.level}</h3>
                <p className="text-paper/70 leading-relaxed max-w-md">{track.description}</p>
              </div>

              <ul className="flex flex-col gap-2 font-mono text-sm text-paper/60">
                {track.modules.map((mod) => (
                  <li key={mod} className="flex gap-3">
                    <span className="text-brass-light">—</span>
                    {mod}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
