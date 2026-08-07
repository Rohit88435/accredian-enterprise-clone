"use client";

import { FormEvent, useState } from "react";
import SectionHeading from "./SectionHeading";

type Status = "idle" | "loading" | "success" | "error";

export default function LeadForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = event.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      workEmail: (form.elements.namedItem("workEmail") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      teamSize: (form.elements.namedItem("teamSize") as HTMLSelectElement).value,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok || !json.ok) {
        setStatus("error");
        setErrorMsg(json.error ?? "Something went wrong. Try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("Could not reach the server. Try again.");
    }
  }

  return (
    <section id="lead" className="py-20 md:py-28 bg-midnight text-paper">
      <div className="container-page grid gap-12 md:grid-cols-2 items-start">
        <SectionHeading
          eyebrow="Start a conversation"
          title="Tell us where the gap is. We'll bring a plan, not a pitch."
          description="A fifteen-minute call with someone who has actually run a cohort — no sales deck required on your end."
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              Full name
              <input
                required
                name="name"
                type="text"
                placeholder="Jordan Lee"
                className="bg-transparent border border-paper/30 px-4 py-3 text-paper placeholder:text-paper/40 focus:border-brass-light outline-none"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              Work email
              <input
                required
                name="workEmail"
                type="email"
                placeholder="jordan@company.com"
                className="bg-transparent border border-paper/30 px-4 py-3 text-paper placeholder:text-paper/40 focus:border-brass-light outline-none"
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm">
              Company
              <input
                required
                name="company"
                type="text"
                placeholder="Acme Corp"
                className="bg-transparent border border-paper/30 px-4 py-3 text-paper placeholder:text-paper/40 focus:border-brass-light outline-none"
              />
            </label>

            <label className="flex flex-col gap-2 text-sm">
              Team size
              <select
                name="teamSize"
                defaultValue="10-50"
                className="bg-midnight border border-paper/30 px-4 py-3 text-paper focus:border-brass-light outline-none"
              >
                <option value="1-10">1–10</option>
                <option value="10-50">10–50</option>
                <option value="50-200">50–200</option>
                <option value="200+">200+</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-brass text-midnight hover:bg-brass-light transition-colors disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : "Request a consultation"}
          </button>

          <div aria-live="polite" className="min-h-[1.5rem] text-sm">
            {status === "success" && (
              <p className="text-brass-light">
                Received — someone from our team will reach out within one business day.
              </p>
            )}
            {status === "error" && <p className="text-red-300">{errorMsg}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
