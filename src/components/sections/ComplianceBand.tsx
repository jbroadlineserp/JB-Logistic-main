import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { EASE } from "@/lib/motion";

const checks = [
  "National Permit",
  "Comprehensive Insurance",
  "Fitness Certificates",
  "PUC Verified",
  "Professional Drivers",
  "Govt. Compliance",
  "Safety Standards",
  "Document Audited",
];

function AnimatedCheck({ delay = 0 }: { delay?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true });
  return (
    <svg ref={ref} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <motion.path
        d="M5 12.5 L10 17.5 L19 7"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay }}
      />
    </svg>
  );
}

export function ComplianceBand() {
  return (
    <section className="relative overflow-hidden bg-[#0A0F1A] px-6 py-28 text-[var(--ivory)] lg:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/4 h-[400px] w-[400px] rounded-full opacity-30"
        style={{ background: "radial-gradient(circle, var(--gold), transparent 70%)", filter: "blur(80px)" }}
      />
      <div className="relative mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="eyebrow">Safety & compliance</div>
          <SplitText
            as="h2"
            text="Compliant. Insured. Always."
            highlight="Always."
            className="mt-5 font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ivory)] md:text-[52px]"
          />
          <Reveal as="p" delay={0.3} className="mt-6 max-w-[42ch] text-[14.5px] leading-relaxed text-[var(--ivory)]/65">
            Every vehicle in our fleet carries the certifications required to move regulated cargo across India, and every driver undergoes safety training before being assigned to a route.
          </Reveal>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {checks.map((c, i) => (
            <Reveal key={c} delay={i * 0.05}>
              <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.06]">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--gold)]/20 text-[var(--gold)]">
                  <AnimatedCheck delay={i * 0.05} />
                </div>
                <div className="text-[14px] text-[var(--ivory)]/90">{c}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}