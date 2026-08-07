import { Reveal } from "@/components/motion/Reveal";
import { Check } from "lucide-react";
import opsHighway from "@/assets/ops-highway.jpg";
import opsDriver from "@/assets/ops-driver.jpg";
import opsWarehouse from "@/assets/ops-warehouse.jpg";
import { SplitText } from "@/components/motion/SplitText";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

const items = [
  { title: "Mission", body: "Move the essentials of industry with precision, care and unwavering reliability." },
  { title: "Vision", body: "To be India's most trusted partner for LPG and industrial road logistics." },
  { title: "Commitment", body: "Safety-first operators, transparent pricing and long-term partnerships." },
];

export function MissionCards() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const y3 = useTransform(scrollYProgress, [0, 1], [30, -30]);
  const y4 = useTransform(scrollYProgress, [0, 1], [-20, 40]);

  return (
    <section ref={ref} className="relative px-6 py-28 lg:px-10">
      <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">About JB Roadliiness</div>
          <SplitText
            as="h2"
            text="A logistics partner built on discipline and care."
            highlight="discipline"
            className="mt-5 font-display text-[36px] leading-[1.05] tracking-tight text-[var(--ink)] md:text-[52px]"
          />
          <Reveal as="p" delay={0.3} className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-[var(--ink)]/65">
            For over Thirt-Five years, JB Roadliiness has moved India's most critical industrial cargo — from LPG cylinders to bulk distribution — through a professionally managed fleet, trained drivers and real-time operations. We build relationships that last decades, not deliveries.
          </Reveal>

          <div className="mt-10 space-y-4">
            {items.map((m, i) => (
              <Reveal key={m.title} delay={0.1 + i * 0.1}>
                <div className="group flex gap-4 rounded-2xl border border-[var(--line)] bg-white/60 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:shadow-[0_24px_60px_-32px_rgba(201,169,106,0.5)]">
                  <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--gold)]/15 text-[var(--gold)] transition-transform duration-500 group-hover:rotate-[20deg]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </div>
                  <div>
                    <div className="font-display text-[17px] text-[var(--ink)]">{m.title}</div>
                    <div className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink)]/65">{m.body}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div className="grid grid-cols-2 gap-4">
            <motion.div style={{ y: y2 }} className="mt-12 overflow-hidden rounded-2xl border border-[var(--line)]">
              <img src={opsDriver} alt="Truck driver portrait" loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            </motion.div>
            <motion.div style={{ y: y3 }} className="overflow-hidden rounded-2xl border border-[var(--line)]">
              <img src={opsHighway} alt="Truck on highway at sunset" loading="lazy" className="aspect-[5/4] w-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            </motion.div>
            <motion.div style={{ y: y4 }} className="overflow-hidden rounded-2xl border border-[var(--line)]">
              <img src={opsWarehouse} alt="Interior of modern warehouse" loading="lazy" className="aspect-[5/4] w-full object-cover transition-transform duration-[1400ms] hover:scale-105" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}