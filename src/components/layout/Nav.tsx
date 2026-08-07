import { Link, useRouterState } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { cn } from "@/lib/utils";

import logoImg from "@/assets/logo.jpeg";

const links = [
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/fleet", label: "Fleet" },
  { to: "/process", label: "Process" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ["rgba(251,247,239,0)", "rgba(251,247,239,0.78)"]);
  const blur = useTransform(scrollY, [0, 80], ["blur(0px)", "blur(14px)"]);
  const border = useTransform(scrollY, [0, 80], ["rgba(11,18,32,0)", "rgba(11,18,32,0.08)"]);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{ backgroundColor: bg, backdropFilter: blur, WebkitBackdropFilter: blur, borderBottomColor: border }}
      className="fixed inset-x-0 top-0 z-50 border-b"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="group flex items-center gap-3" aria-label="JB roadlines home">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--gold)]/40 bg-white/10 p-0.5 shadow-sm">
            <img src={logoImg} alt="JB Roadliiness Logo" className="h-full w-full rounded-full object-cover" />
            <span
              className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ boxShadow: "0 0 0 1px var(--gold), 0 0 28px -4px color-mix(in oklab, var(--gold) 70%, transparent)" }}
            />
          </div>
          <div className="leading-tight">
            <div className="font-display text-[15px] tracking-tight text-[var(--ink)]">JB Roadliiness</div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-[var(--ink)]/55">Trust on every mile</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                preload="intent"
                className="group relative px-4 py-2 text-[13px] text-[var(--ink)]/75 transition-colors hover:text-[var(--ink)]"
              >
                {l.label}
                <span
                  className={cn(
                    "absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-[var(--gold)] transition-transform duration-500 group-hover:scale-x-100",
                    active && "scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:block">
            <MagneticButton>
              Get a quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </Link>
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)] bg-white/60 md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--ivory)]/95 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-[1280px] flex-col px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--line)] py-3 text-sm text-[var(--ink)]/80 last:border-b-0"
              >
                {l.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-4">
              <MagneticButton className="w-full justify-center">Get a quote</MagneticButton>
            </Link>
          </div>
        </div>
      )}
    </motion.header>
  );
}