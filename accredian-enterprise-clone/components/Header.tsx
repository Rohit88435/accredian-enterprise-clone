"use client";

import { useState } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-medium text-ink">Ledger</span>
          <span className="eyebrow hidden sm:inline">Enterprise</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-soft hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#lead"
          className="hidden md:inline-flex items-center px-5 py-2.5 text-sm font-medium bg-ink text-paper hover:bg-midnight transition-colors"
        >
          Book a consultation
        </Link>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-rule bg-paper">
          <div className="container-page flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-ink-soft hover:text-ink border-b border-rule/70 last:border-none"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#lead"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium bg-ink text-paper"
            >
              Book a consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
