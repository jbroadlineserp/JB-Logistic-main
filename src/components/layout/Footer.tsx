import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import logoImg from "@/assets/logo.jpeg";

const columns = [
  {
    title: "Company",
    items: [
      { to: "/about", label: "About" },
      { to: "/process", label: "Process" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Operations",
    items: [
      { to: "/services", label: "Services" },
      { to: "/fleet", label: "Fleet" },
      { to: "/contact", label: "Coverage" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-[var(--line)] bg-[var(--ivory)]">
      <div
        className="pointer-events-none absolute inset-x-0 -top-px h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full opacity-40"
        style={{
          background: "radial-gradient(circle, color-mix(in oklab, var(--gold) 30%, transparent), transparent 70%)",
          filter: "blur(80px)",
          animation: "drift 24s ease-in-out infinite",
        }}
      />
      <div className="relative mx-auto max-w-[1280px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--gold)]/40 bg-white/10 p-0.5 shadow-sm">
                <img src={logoImg} alt="JB Roadliiness Logo" className="h-full w-full rounded-full object-cover" />
              </div>
              <div>
                <div className="font-display text-[15px] text-[var(--ink)]">JB Roadliiness</div>
                <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/55">Trust on every mile</div>
              </div>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-[var(--ink)]/65">
              Delivering reliability across every mile. Safe, efficient and professionally managed LPG  transport across India.
            </p>
          </div>

          {columns.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="eyebrow">{c.title}</div>
              <ul className="mt-4 space-y-3">
                {c.items.map((i) => (
                  <li key={i.label}>
                    <Link
                      to={i.to}
                      className="group inline-flex items-center text-sm text-[var(--ink)]/75 transition-colors hover:text-[var(--ink)]"
                    >
                      <span className="relative">
                        {i.label}
                        <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-500 group-hover:scale-x-100" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-3">
            <div className="eyebrow">Operations desk</div>
            <div className="mt-4 space-y-2 text-sm text-[var(--ink)]/75">
              <div>+91 99245 87232</div>
              <div>jbroadlineserp@gmail.com</div>
              <div className="text-[var(--ink)]/55">Near JB Pavalion & Cafe Bhavnagar Taleja highway, budhel, 366002</div>
            </div>
            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-1 text-sm text-[var(--ink)]"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 text-xs text-[var(--ink)]/50 sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} JB Roadliiness Pvt. Ltd. All rights reserved.</div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold)]" style={{ animation: "pulse-dot 2.4s ease-in-out infinite" }} />
            Live operations · 24×7
          </div>
        </div>
      </div>
    </footer>
  );
}