import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-rule py-12">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-3 max-w-xs">
          <span className="font-display text-xl text-ink">Ledger</span>
          <p className="text-sm text-ink-soft leading-relaxed">
            An original design exercise recreating the Accredian Enterprise landing page for a
            Full Stack Developer Intern assignment. Not affiliated with Accredian.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <span className="eyebrow">Sections</span>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-ink-soft hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <span className="eyebrow">Contact</span>
          <p className="text-sm text-ink-soft">hello@ledger-enterprise.example</p>
          <p className="text-sm text-ink-soft">+91 00000 00000</p>
        </div>
      </div>

      <div className="container-page mt-10 pt-6 border-t border-rule text-xs text-ink-soft/70 font-mono">
        © {new Date().getFullYear()} Ledger Enterprise — built as an assignment submission.
      </div>
    </footer>
  );
}
