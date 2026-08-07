import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/lib/motion";

const faqs = [
  { q: "What types of cargo do you transport?", a: "We specialise in LPG cylinder transportation, industrial cargo, bulk freight and dedicated contract transport for enterprise clients across India." },
  { q: "Which regions of India do you cover?", a: "Our trunk routes cover 84+ cities across Maharashtra, Gujarat, Karnataka, Tamil Nadu, Telangana and the National Capital Region." },
  { q: "How can we book a shipment?", a: "Reach our operations desk by phone or email and a coordinator will respond within one business hour with a tailored quote." },
  { q: "What safety measures are in place?", a: "Every truck is GPS-monitored, every driver is safety-trained, and every shipment carries a documented chain-of-custody." },
  { q: "Do you support long-term contracts?", a: "Yes. We offer dedicated fleet contracts with custom SLAs, on-site coordinators and quarterly performance reviews." },
  { q: "What documents are provided per trip?", a: "Lorry receipt, e-way bill, delivery confirmation and a signed POD — accessible digitally in your client portal." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="eyebrow">FAQ</div>
          <SplitText
            as="h2"
            text="Answers, straight."
            highlight="straight."
            className="mt-5 font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[48px]"
          />
          <Reveal as="p" delay={0.3} className="mt-5 text-[14.5px] leading-relaxed text-[var(--ink)]/65">
            Still curious? Our team replies to every enterprise enquiry personally.
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className="font-display text-[16px] text-[var(--ink)] md:text-[18px]">{f.q}</span>
                    <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[var(--line)] text-[var(--ink)]/60 transition-colors group-hover:border-[var(--gold)] group-hover:text-[var(--gold)]">
                      <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.4, ease: EASE }}>
                        <Plus className="h-3.5 w-3.5" />
                      </motion.span>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial={{ y: -8, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -8, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="pb-6 pr-12 text-[14.5px] leading-relaxed text-[var(--ink)]/70"
                        >
                          {f.a}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}